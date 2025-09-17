// Sungka board setup: 7 pits per player, 1 store each
const INITIAL_STONES = 7;
let pits = [Array(7).fill(INITIAL_STONES), Array(7).fill(INITIAL_STONES)];
let stores = [0, 0]; // right store = Player 1, left store = Player 2
let currentPlayer = 0; // 0 = bottom (Player 1), 1 = top (Player 2)

const topRow = document.getElementById("top-row");
const bottomRow = document.getElementById("bottom-row");
const store0El = document.getElementById("store0");
const store1El = document.getElementById("store1");
const currentEl = document.getElementById("current");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("reset");

// Render the board UI
function renderBoard() {
  topRow.innerHTML = "";
  bottomRow.innerHTML = "";

  // Top row (Player 2) shown reversed
  for (let i = 6; i >= 0; i--) {
    const pitEl = createPit(1, i);
    topRow.appendChild(pitEl);
  }

  // Bottom row (Player 1)
  for (let i = 0; i < 7; i++) {
    const pitEl = createPit(0, i);
    bottomRow.appendChild(pitEl);
  }

  // Stores
  store0El.textContent = stores[0];
  store1El.textContent = stores[1];
  currentEl.textContent = currentPlayer === 0 ? "Player 1" : "Player 2";
}

// Create pit element
function createPit(player, idx) {
  const pitEl = document.createElement("div");
  pitEl.className = "pit";

  // Stones container
  const stonesContainer = document.createElement("div");
  stonesContainer.className = "stones";

  // Add stones visually
  for (let s = 0; s < pits[player][idx]; s++) {
    const stone = document.createElement("div");
    stone.className = "stone";
    stonesContainer.appendChild(stone);
  }

  // Stone count below
  const countEl = document.createElement("div");
  countEl.className = "pit-count";
  countEl.textContent = pits[player][idx];

  pitEl.appendChild(stonesContainer);
  pitEl.appendChild(countEl);

  if (player === currentPlayer && pits[player][idx] > 0) {
    pitEl.addEventListener("click", () => move(player, idx));
  } else {
    pitEl.classList.add("disabled");
  }

  return pitEl;
}

// Handle a move
function move(player, idx) {
  let stones = pits[player][idx];
  pits[player][idx] = 0;
  let p = player;
  let i = idx;

  while (stones > 0) {
    i++;
    if (i === 7) {
      if (p === player) {
        stores[player]++;
        stones--;
        if (stones === 0) {
          // Last stone in own store: extra turn
          renderBoard();
          messageEl.textContent = "Extra turn!";
          return;
        }
      }
      p = 1 - p;
      i = -1;
    } else {
      pits[p][i]++;
      stones--;
    }
  }

  currentPlayer = 1 - currentPlayer;
  renderBoard();
  checkGameOver();
}

// Check if game is over
function checkGameOver() {
  const empty0 = pits[0].every(v => v === 0);
  const empty1 = pits[1].every(v => v === 0);

  if (empty0 || empty1) {
    if (!empty0) stores[0] += pits[0].reduce((a,b) => a+b, 0);
    if (!empty1) stores[1] += pits[1].reduce((a,b) => a+b, 0);
    pits = [Array(7).fill(0), Array(7).fill(0)];
    renderBoard();

    if (stores[0] > stores[1]) {
      messageEl.textContent = "Game over! Player 1 wins!";
    } else if (stores[1] > stores[0]) {
      messageEl.textContent = "Game over! Player 2 wins!";
    } else {
      messageEl.textContent = "Game over! It's a tie!";
    }
  }
}

// Reset
resetBtn.addEventListener("click", () => {
  pits = [Array(7).fill(INITIAL_STONES), Array(7).fill(INITIAL_STONES)];
  stores = [0, 0];
  currentPlayer = 0;
  messageEl.textContent = "";
  renderBoard();
});

renderBoard();
