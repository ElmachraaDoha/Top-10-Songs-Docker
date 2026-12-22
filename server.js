// server.js: starts the app and CONNECTS the pieces. No business logic here.
const express = require("express");

const MusicService = require("./services/MusicService");
const createMusicRoutes = require("./routes/musicRoutes");

// Import providers
const AppleRSSProvider = require("./providers/AppleRSSProvider");
const DeezerProvider = require("./providers/DeezerProvider");
const FakeMusicProvider = require("./providers/FakeMusicProvider");

// Create provider instances
const appleProvider = new AppleRSSProvider();
const deezerProvider = new DeezerProvider();
const fakeProvider = new FakeMusicProvider();

// Create the service
const musicService = new MusicService({
    apple: appleProvider,
    deezer: deezerProvider,
    fake: fakeProvider
});

const app = express();

// Make public files accessible to the user
app.use(express.static("public"));
// All API routes live under /api
app.use("/api", createMusicRoutes(musicService));

// Configure server
app.listen(3000, "0.0.0.0", () => {console.log("SOUNDWAVE running on http://localhost:3000");});