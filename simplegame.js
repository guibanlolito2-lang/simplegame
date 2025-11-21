const symbols = ["🍎","🍌","🍇","🍓","🍊","🍉","🥝","🍑"];
let cards, first, second, lock, moves, timer, timerInterval;

const game = document.getElementById("game");
const restartBtn = document.getElementById("restartBtn");
const movesText = document.getElementById("moves");
const timerText = document.getElementById("timer");

startGame();

restartBtn.addEventListener("click", startGame);

function startGame() {
  game.innerHTML = "";
  first = null;
  second = null;
  lock = false;
  moves = 0;
  timer = 0;

  movesText.textContent = moves;
  timerText.textContent = timer;

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer++;
    timerText.textContent = timer;
  }, 1000);

  cards = [...symbols, ...symbols];
  cards.sort(() => Math.random() - 0.5);

  cards.forEach((symbol, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.symbol = symbol;
    card.dataset.index = index;

    card.addEventListener("click", () => handleCardClick(card));
    game.appendChild(card);
  });
}

function handleCardClick(card) {
  if (lock || card.classList.contains("flipped")) return;

  card.classList.add("flipped");
  card.textContent = card.dataset.symbol;

  if (!first) {
    first = card;
  } else {
    second = card;
    lock = true;
    moves++;
    movesText.textContent = moves;

    if (first.dataset.symbol === second.dataset.symbol) {
      first.classList.add("matched");
      second.classList.add("matched");

      first = second = null;
      lock = false;

      checkWin();
    } else {
      setTimeout(() => {
        first.classList.remove("flipped");
        second.classList.remove("flipped");
        first.textContent = "";
        second.textContent = "";

        first = second = null;
        lock = false;
      }, 900);
    }
  }
}

function checkWin() {
  const matchedCount = document.querySelectorAll(".matched").length;
  if (matchedCount === symbols.length * 2) {
    clearInterval(timerInterval);
    setTimeout(() => {
      alert(`🎉 You Win!\nMoves: ${moves}\nTime: ${timer}s`);
    }, 300);
  }
}
