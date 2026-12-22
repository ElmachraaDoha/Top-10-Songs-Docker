const IMusicService = require("./IMusicService");
 
// MusicService coordinates the providers.
// It receives them from outside (dependency injection) and only knows
// the MusicProvider contract: "every provider has getTopSongs()".
// It never requires AppleRSSProvider or DeezerProvider.
class MusicService extends IMusicService 
{
        // providers: an object like { apple: <provider>, deezer: <provider> }
        constructor(providers) 
        {
            super();
            this.providers = providers;
        }
        
        async getTopSongs(providerName) 
        {
            // Object.hasOwn: only accept names we registered ("constructor" etc. are rejected)
            if (!Object.hasOwn(this.providers, providerName)) 
            {
                const error = new Error(`Unknown provider: ${providerName}`);
                error.code = "UNKNOWN_PROVIDER"; // the route decides what HTTP status this means
                throw error;
            }
        
            return this.providers[providerName].getTopSongs();
        }
}
 
module.exports = MusicService;
 
