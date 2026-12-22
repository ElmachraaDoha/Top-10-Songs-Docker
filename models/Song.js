// Song: one song, described the same way no matter which provider it came from.
// Providers (Apple, Deezer...) convert THEIR data into this shape.
// The rest of the app only ever sees Song objects.
class Song {
  constructor({ title, artist, image, link }) {
    this.title = title;   // song name
    this.artist = artist; // artist name
    this.image = image;   // album artwork URL
    this.link = link;     // page where the user can discover the song
  }
}

module.exports = Song;
