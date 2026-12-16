//import express librarie
const express = require("express");

//create a server application
const app = express();


// Make public files accessible to user 
app.use(express.static("public"));

// Apple iTunes Top Songs RSS feed
const RSS_URL =
  "https://rss.applemarketingtools.com/api/v2/ca/music/most-played/10/songs.json";

// API to retrieve the Top 10 songs
app.get("/api/songs", async (req, res) => {

  try {
    const response = await fetch(RSS_URL);//send request to apple API,await: wait for the response 

    if (!response.ok) { throw new Error("Apple RSS request failed");}//chech if http req was successful

    const data = await response.json();//convert response to json

    res.json(data.feed.results.slice(0, 10));// take first 10

  } catch (error) {

    console.error(error);
    res.status(500).json({error: "Unable to retrieve songs"});
  }
});

//configure server
app.listen(3000, "0.0.0.0", () => {
  console.log(`SOUNDWAVE running on http://localhost:3000`);
});