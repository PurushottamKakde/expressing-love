// Move "No" button randomly 😈
function moveRandomEl(elm) {
  elm.style.position = "absolute";
  elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
  elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

const moveRandom = document.querySelector("#move-random");

if (moveRandom) {
  moveRandom.addEventListener("mouseenter", function (e) {
    moveRandomEl(e.target);
  });
}

// 🎵 Background music play on first click
document.addEventListener("click", function () {
  const music = document.getElementById("bg-music");
  if (music && music.paused) {
    music.volume = 0.4; // romantic volume ❤️
    music.play();
  }
});
