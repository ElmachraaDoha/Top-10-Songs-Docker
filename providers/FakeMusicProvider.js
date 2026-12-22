
const MusicProvider = require("./MusicProvider");
const Song = require("../models/Song");

class FakeMusicProvider extends MusicProvider {

    async getTopSongs() {

        const songs = [
            new Song({
                title: "Midnight Dreams",
                artist: "Luna",
                image: "https://placehold.co/300x300?text=Midnight+Dreams",
                link: "https://example.com/midnight-dreams"
            }),

            new Song({
                title: "Golden Sky",
                artist: "Alex Morgan",
                image: "https://placehold.co/300x300?text=Golden+Sky",
                link: "https://example.com/golden-sky"
            }),

            new Song({
                title: "Lost in Music",
                artist: "The Waves",
                image: "https://placehold.co/300x300?text=Lost+in+Music",
                link: "https://example.com/lost-in-music"
            }),

            new Song({
                title: "Summer Nights",
                artist: "Emma Rose",
                image: "https://placehold.co/300x300?text=Summer+Nights",
                link: "https://example.com/summer-nights"
            }),

            new Song({
                title: "Electric Heart",
                artist: "Neon",
                image: "https://placehold.co/300x300?text=Electric+Heart",
                link: "https://example.com/electric-heart"
            }),

            new Song({
                title: "Ocean Eyes",
                artist: "Blue Horizon",
                image: "https://placehold.co/300x300?text=Ocean+Eyes",
                link: "https://example.com/ocean-eyes"
            }),

            new Song({
                title: "Dancing Shadows",
                artist: "Mia Stone",
                image: "https://placehold.co/300x300?text=Dancing+Shadows",
                link: "https://example.com/dancing-shadows"
            }),

            new Song({
                title: "Forever Young",
                artist: "The Echoes",
                image: "https://placehold.co/300x300?text=Forever+Young",
                link: "https://example.com/forever-young"
            }),

            new Song({
                title: "Neon Lights",
                artist: "Chris Nova",
                image: "https://placehold.co/300x300?text=Neon+Lights",
                link: "https://example.com/neon-lights"
            }),

            new Song({
                title: "Endless Summer",
                artist: "Sophie Ray",
                image: "https://placehold.co/300x300?text=Endless+Summer",
                link: "https://example.com/endless-summer"
            })
        ];

        return songs;
    }
}

module.exports = FakeMusicProvider;
