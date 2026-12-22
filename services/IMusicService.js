// IMusicService: the CONTRACT the routes depend on.
// Routes know only this shape, never the concrete MusicService.
class IMusicService 
{
  // providerName: string (e.g. "apple" or "deezer")
  // Must return a Promise of an array of Song objects.
  async getTopSongs(providerName) 
  { throw new Error("getTopSongs() must be implemented by the service");}
  
}
 
module.exports = IMusicService;
 
