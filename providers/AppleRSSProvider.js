const MusicProvider = require("./MusicProvider");
const Song = require("../models/Song");


// Apple Music RSS feed (Canada storefront, 10 most played songs)
const APPLE_URL = "https://rss.applemarketingtools.com/api/v2/ca/music/most-played/10/songs.json";


// AppleRSSProvider follows the MusicProvider contract (extends = "is a").
class AppleRSSProvider extends MusicProvider 
{

    constructor(url = APPLE_URL) {
      super();
      this.url = url;
    }

    async getTopSongs()
    {
        const response = await fetch(this.url);
        if (!response.ok) { throw new Error("Apple RSS request failed");}
        const data = await response.json();

        // Apple's shape: data.feed.results[] -> convert each item into a Song
        return data.feed.results.slice(0, 10).map(
          (item) =>
            new Song({
              title: item.name,
              artist: item.artistName,
              image: item.artworkUrl100,
              link: item.url,
            })
        );
    }
}

module.exports = AppleRSSProvider;