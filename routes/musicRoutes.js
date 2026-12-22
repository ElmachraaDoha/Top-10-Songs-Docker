const express = require("express");

// The "Music API": the HTTP endpoints of SOUNDWAVE.
// It receives a service (anything that follows IMusicService) from outside.
// It does NOT know Apple or Deezer exist.
function createMusicRoutes(musicService)
{
    const router = express.Router();

    // GET /api/songs?provider=apple   or   GET /api/songs?provider=deezer
    router.get("/songs", async (req, res) => {
        const provider = req.query.provider || "apple"; // Apple is the default

        try 
        {
            const songs = await musicService.getTopSongs(provider);
            res.json(songs);
        } catch (error) 
        {
            // The service says WHAT went wrong, the route decides the HTTP status
            if (error.code === "UNKNOWN_PROVIDER") { return res.status(400).json({ error: `Unknown provider: ${provider}` }); }

            console.error(error);
            res.status(500).json({ error: "Unable to retrieve songs" });
        }
    });

    return router;
}

module.exports = createMusicRoutes;