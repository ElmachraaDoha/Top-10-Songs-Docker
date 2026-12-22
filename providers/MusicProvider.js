// MusicProvider: the CONTRACT every music source must follow (Strategy pattern).
// JavaScript has no "interface" keyword, so we use a base class whose
// method throws until a real provider overrides it.
class MusicProvider 
{
  // Must return a Promise of an array of Song objects.
  async getTopSongs() 
  { throw new Error("getTopSongs() must be implemented by the provider") }

}

module.exports = MusicProvider;
