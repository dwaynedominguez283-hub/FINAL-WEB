(function () {
  const game = document.createElement("aside");
  game.className = "bored-game";
  game.setAttribute("aria-label", "Quick catch-the-dot game");
  game.innerHTML = `
    <button class="bored-game__launcher" type="button" aria-expanded="false" aria-controls="bored-game-panel" aria-label="Open quick game">Play</button>
    <div class="bored-game__panel" id="bored-game-panel" hidden>
      <div class="bored-game__header">
        <span>Quick Game</span>
        <span class="bored-game__stats" aria-live="polite">Score: 0 | 10s</span>
        <button class="bored-game__close" type="button" aria-label="Close quick game">&times;</button>
      </div>
      <div class="bored-game__arena">
        <button class="bored-game__target" type="button" aria-label="Catch the dot"></button>
      </div>
      <div class="bored-game__controls">
        <span class="bored-game__message">Feeling bored?</span>
        <button class="bored-game__start" type="button">Start</button>
      </div>
    </div>
  `;
  document.body.appendChild(game);

  const launcher = game.querySelector(".bored-game__launcher");
  const panel = game.querySelector(".bored-game__panel");
  const closeButton = game.querySelector(".bored-game__close");
  const arena = game.querySelector(".bored-game__arena");
  const target = game.querySelector(".bored-game__target");
  const startButton = game.querySelector(".bored-game__start");
  const stats = game.querySelector(".bored-game__stats");
  const message = game.querySelector(".bored-game__message");

  let score = 0;
  let timeLeft = 10;
  let timer = null;

  function closeGame() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
      target.style.display = "none";
      startButton.textContent = "Start";
      message.textContent = "Feeling bored?";
    }
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher.addEventListener("click", function () {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    startButton.focus();
  });
  closeButton.addEventListener("click", closeGame);

  function moveTarget() {
    const maxX = Math.max(0, arena.clientWidth - target.offsetWidth);
    const maxY = Math.max(0, arena.clientHeight - target.offsetHeight);
    target.style.left = Math.floor(Math.random() * (maxX + 1)) + "px";
    target.style.top = Math.floor(Math.random() * (maxY + 1)) + "px";
  }

  function endGame() {
    window.clearInterval(timer);
    timer = null;
    target.style.display = "none";
    startButton.textContent = "Again";
    message.textContent = "Game over!";
  }

  function startGame() {
    window.clearInterval(timer);
    score = 0;
    timeLeft = 10;
    stats.textContent = "Score: 0 | 10s";
    message.textContent = "Catch the dot!";
    startButton.textContent = "Restart";
    target.style.display = "block";
    moveTarget();

    timer = window.setInterval(function () {
      timeLeft -= 1;
      stats.textContent = "Score: " + score + " | " + timeLeft + "s";
      if (timeLeft <= 0) endGame();
    }, 1000);
  }

  target.addEventListener("click", function () {
    if (!timer) return;
    score += 1;
    stats.textContent = "Score: " + score + " | " + timeLeft + "s";
    moveTarget();
  });

  startButton.addEventListener("click", startGame);
})();
