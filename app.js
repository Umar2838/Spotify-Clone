const player = document.getElementById("globalPlayer");
let currentCard = null;

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const audioSrc = card.dataset.audio;
    if (!audioSrc) return;

    if (currentCard === card) {
      if (player.paused) {
        player.play();
      } else {
        player.pause();
      }
      return;
    }

    currentCard = card;
    player.src = audioSrc;
    player.play();
  });
});


const artistSongsData = {
  pritam: [
    { title: "Kesariya", src: "audio/Pal Pal(KoshalWorld.Com).mp3" }
  ],
  afusic: [
    { title: "Pal Pal", src: "audio/Pal Pal(KoshalWorld.Com).mp3" }
  ],
  atif: [
    { title: "Jhol", src: "audio/Jhol(KoshalWorld.Com).mp3" }
  ],
  shubh: [
    { title: "Safar", src: "audio/Safar - Juss (Mr-Punjab.Com).mp3" }
  ],
  anuv: [
    { title: "Afsos", src: "audio/AFSOS ft. AP Dhillon(KoshalWorld.Com).mp3" }
  ]
};

const modal = document.getElementById("artistModal");
const artistNameEl = document.getElementById("artistName");
const artistSongsEl = document.getElementById("artistSongs");
const closeBtn = document.querySelector(".artist-close");

document.querySelectorAll(".card[data-artist]").forEach(card => {
  card.addEventListener("click", () => {
    const artistKey = card.dataset.artist;
    const songs = artistSongsData[artistKey];
    if (!songs) return;

    artistNameEl.textContent = card.querySelector("strong").textContent;
    artistSongsEl.innerHTML = "";

    songs.forEach(song => {
      const li = document.createElement("li");
      li.textContent = song.title;
      li.onclick = () => {
        globalPlayer.src = song.src;
        globalPlayer.play();
      };
      artistSongsEl.appendChild(li);
    });

    modal.classList.remove("hidden");
  });
});

closeBtn.onclick = () => modal.classList.add("hidden");
modal.onclick = e => {
  if (e.target === modal) modal.classList.add("hidden");
};


const artistCover = document.getElementById("artistCover");
const artistPlayBtn = document.querySelector(".artist-play-btn");

document.querySelectorAll(".card[data-artist]").forEach(card => {
  card.addEventListener("click", () => {
    const artistKey = card.dataset.artist;
    const songs = artistSongsData[artistKey];
    if (!songs) return;

    artistNameEl.textContent = card.querySelector("strong").textContent;
    artistCover.src = card.querySelector("img").src;

    artistSongsEl.innerHTML = "";

    songs.forEach(song => {
      const li = document.createElement("li");
      li.textContent = song.title;
      li.onclick = () => {
        globalPlayer.src = song.src;
        globalPlayer.play();
      };
      artistSongsEl.appendChild(li);
    });

    artistPlayBtn.onclick = () => {
      globalPlayer.src = songs[0].src;
      globalPlayer.play();
    };

    modal.classList.remove("hidden");
  });
});
