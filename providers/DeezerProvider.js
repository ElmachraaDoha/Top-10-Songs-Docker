const MusicProvider = require("./MusicProvider");
const Song = require("../models/Song");


// Deezer chart API (top 10 tracks)
const DEEZER_URL = "https://api.deezer.com/chart/0/tracks?limit=10";


// DeezerProvider follows the SAME contract as AppleRSSProvider.
class DeezerProvider extends MusicProvider 
{
    constructor(url = DEEZER_URL) {
        super();
        this.url = url;
    }

    async getTopSongs() 
    {

        const response = await fetch(this.url);
        if (!response.ok) { throw new Error("Deezer API request failed");}
        const data = await response.json();

        // Deezer's shape: data.data[] -> convert each item into a Song
        return data.data.slice(0, 10).map(
        (item) =>
            new Song({
            title: item.title,
            artist: item.artist.name,
            image: item.album.cover_medium,
            link: item.link,
            })
        );
    }
}

module.exports = DeezerProvider;