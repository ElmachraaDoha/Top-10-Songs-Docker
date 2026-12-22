const container = document.getElementById("songs-container");
const providerTitle = document.getElementById("provider-title");

const appleBtn = document.getElementById("apple-btn");
const deezerBtn = document.getElementById("deezer-btn");
const fakeBtn = document.getElementById("fake-btn");

// Page titles (just labels, the front-end no longer knows each provider's data format)
const PROVIDER_TITLES = 
{
    apple: "APPLE MUSIC CHART",
    deezer: "DEEZER CHART",
    fake: "Fake Music"
};

// Load songs from the selected provider
async function loadSongs(provider) 
{
    try
    {   container.innerHTML = "Loading songs...";
        
        const response = await fetch(`/api/songs?provider=${provider}`);// ONE endpoint for every provider

        if (!response.ok) { throw new Error("Could not load songs"); }

        // Every song has the same shape: { title, artist, image, link }
        const songs = await response.json();
        container.innerHTML = "";

        // Display each song
        songs.forEach((song, index) => {

            const card = document.createElement("div");
            card.className = "song-card";

            const image = document.createElement("img");
            image.src = song.image;
            image.alt = "Album artwork";

            const number = document.createElement("span");
            number.textContent = String(index + 1).padStart(2, "0");

            const info = document.createElement("div");
            info.className = "song-info";

            const title = document.createElement("h3");
            title.textContent = song.title;

            const artist = document.createElement("p");
            artist.textContent = song.artist;

            const link = document.createElement("a");
            link.href = song.link;
            link.textContent = "Discover →";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            info.append(title, artist, link);
            card.append(number, image, info);

            container.appendChild(card);
        });

        // Update the page title
        providerTitle.textContent = PROVIDER_TITLES[provider];

    } catch (error) 
    {
        container.textContent = "Unable to load songs. Please try again.";
        console.error(error);
    }
}

// Fake Music button
fakeBtn.addEventListener("click", () => {

    fakeBtn.classList.add("active");
    appleBtn.classList.remove("active");
    deezerBtn.classList.remove("active");

    loadSongs("fake");
});

// Apple Music button
appleBtn.addEventListener("click", () => {

    appleBtn.classList.add("active");
    deezerBtn.classList.remove("active");
    fakeBtn.classList.remove("active");

    loadSongs("apple");
});

// Deezer button
deezerBtn.addEventListener("click", () => {

    deezerBtn.classList.add("active");
    appleBtn.classList.remove("active");
    fakeBtn.classList.remove("active");

    loadSongs("deezer");
});

// Load Apple Music by default
loadSongs("apple");