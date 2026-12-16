
const container = document.getElementById("songs-container");

async function loadSongs() {
    try {
        const response = await fetch("/api/songs");

        if (!response.ok) {
            throw new Error("Could not load songs");
        }

        const songs = await response.json();

        container.innerHTML = "";

        songs.forEach((song, index) => {
            const card = document.createElement("div");
            card.className = "song-card";

            const image = document.createElement("img");
            image.src = song.artworkUrl100;
            image.alt = song.name + " album artwork";

            const number = document.createElement("span");
            number.textContent = String(index + 1).padStart(2, "0");

            const info = document.createElement("div");
            info.className = "song-info";

            const title = document.createElement("h3");
            title.textContent = song.name;

            const artist = document.createElement("p");
            artist.textContent = song.artistName;

            const link = document.createElement("a");
            link.href = song.url;
            link.textContent = "Discover →";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            info.append(title, artist, link);
            card.append(number, image, info);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = "Unable to load songs. Please try again.";
        console.error(error);
    }
}

loadSongs();
