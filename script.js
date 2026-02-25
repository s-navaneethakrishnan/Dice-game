window.onload = function () {
  document.body.className = "bg-blue-200";
  const containerDiv = document.createElement("div");
  containerDiv.className =
    "flex justify-center font-bold items-center flex-col gap-8 h-screen";
  document.body.appendChild(containerDiv);

  const heading = document.createElement("h1");
  heading.textContent = "Dice Game";
  heading.className = "text-5xl font-bold mb-4";
  containerDiv.appendChild(heading);

  const desc = document.createElement("p");
  desc.textContent = "Lets Play Dice Game - First to 30 wins!";
  containerDiv.appendChild(desc);

  const playArea = containerDiv.appendChild(document.createElement("div"));
  playArea.className = "flex justify-evenly w-full items-center";

  const playerOneArea = playArea.appendChild(document.createElement("div"));
  playerOneArea.className = "flex flex-col items-center gap-5";

  const diceArea = playArea.appendChild(document.createElement("div"));
  diceArea.className = "flex flex-col items-center gap-5";

  const playerTwoArea = playArea.appendChild(document.createElement("div"));
  playerTwoArea.className = "flex flex-col items-center gap-5";

  // player-1-content
  const playerOneHeading = playerOneArea.appendChild(
    document.createElement("h2"),
  );
  playerOneHeading.innerText = "Player 1";
  playerOneHeading.className = "text-3xl font-bold text-blue-500";

  const playerOneScore = playerOneArea.appendChild(document.createElement("p"));
  playerOneScore.innerText = "0";
  playerOneScore.className = "text-5xl text-center font-bold text-stone-700";

  const playerOneButton = playerOneArea.appendChild(
    document.createElement("button"),
  );
  playerOneButton.innerText = "Roll now";
  playerOneButton.className =
    "font-bold bg-blue-500 rounded-md hover:bg-blue-700 px-4 py-2 text-white disabled:bg-gray-400";

  // player-2-content
  const playerTwoHeading = playerTwoArea.appendChild(
    document.createElement("h2"),
  );
  playerTwoHeading.innerText = "Player 2";
  playerTwoHeading.className = "text-3xl font-bold text-green-500";

  const playerTwoScore = playerTwoArea.appendChild(document.createElement("p"));
  playerTwoScore.innerText = "0";
  playerTwoScore.className = "text-5xl text-center font-bold text-stone-700";

  const playerTwoButton = playerTwoArea.appendChild(
    document.createElement("button"),
  );
  playerTwoButton.disabled = true;
  playerTwoButton.innerText = "Roll now";
  playerTwoButton.className =
    "font-bold bg-green-500 rounded-md hover:bg-green-700 px-4 py-2 text-white disabled:bg-gray-400";

  // dice-area
  const diceImg = diceArea.appendChild(document.createElement("img"));
  diceImg.src = "./images/1.png";
  diceImg.className = "w-48 h-48";

  // announcement (Moved below dice for better layout)
  const announcement = containerDiv.appendChild(document.createElement("P"));
  announcement.innerText = "";
  announcement.className = "text-5xl text-center font-bold hidden text-red-600";

  // reset-button
  const resetBtn = diceArea.appendChild(document.createElement("button"));
  resetBtn.innerText = "Reset Game";
  resetBtn.className =
    "font-bold bg-black rounded-md hover:bg-gray-700 px-8 py-3 text-white mt-8";

  function rollDice() {
    const diceValue = Math.floor(Math.random() * 6) + 1;
    diceImg.src = "./images/" + diceValue + ".png";
    return diceValue;
  }

  // check-winner
  function checkWinner(score, player) {
    if (score >= 30) {
      announcement.textContent =
        "Congratulations! " + player + " won the Game!";
      announcement.classList.remove("hidden");
      playerOneButton.disabled = true;
      playerTwoButton.disabled = true;
      return true;
    }
    return false;
  }

  playerOneButton.addEventListener("click", () => {
    const diceValue = rollDice();
    const newScore = parseInt(playerOneScore.innerText) + diceValue;
    playerOneScore.innerText = newScore;
    playerOneButton.disabled = true;

    if (!checkWinner(newScore, "Player 1")) {
      playerTwoButton.disabled = false;
      playerTwoButton.focus();
    }
  });

  playerTwoButton.addEventListener("click", () => {
    const diceValue = rollDice();
    const newScore = parseInt(playerTwoScore.innerText) + diceValue;
    playerTwoScore.innerText = newScore;
    playerTwoButton.disabled = true;

    if (!checkWinner(newScore, "Player 2")) {
      playerOneButton.disabled = false;
      playerOneButton.focus();
    }
  });

  resetBtn.addEventListener("click", () => {
    // 1. Reset scores
    playerOneScore.innerText = "0";
    playerTwoScore.innerText = "0";

    // 2. Clear and Hide announcement
    announcement.innerText = "";
    announcement.classList.add("hidden");

    // 3. Reset image and buttons
    diceImg.src = "./images/1.png";
    playerOneButton.disabled = false;
    playerTwoButton.disabled = true;
  });
};
