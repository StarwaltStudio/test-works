const buttons = document.querySelectorAll('[data-choice]');
const result = document.getElementById('result');
const scoreEl = document.getElementById('score');
const countEl = document.getElementById('count');
const playAgainBtn = document.getElementById('playAgain');

const choices = ['Rock', 'Paper', 'Scissors'];

let playerScore = 0;
let computerScore = 0;
let gameCount = 0;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const playerChoice = Number(button.dataset.choice);
    const computerChoice = Math.floor(Math.random() * 3);

    playRound(playerChoice, computerChoice);
  });
});

function playRound(player, computer) {
  gameCount++;

  result.textContent = `You chose ${choices[player]}. Computer chose ${choices[computer]}. `;

  if (player === computer) {
    result.textContent += "It's a tie!";
  } 
  else if (
    (player === 0 && computer === 2) ||
    (player === 1 && computer === 0) ||
    (player === 2 && computer === 1)
  ) {
    result.textContent += "You win!";
    playerScore++;
  } 
  else {
    result.textContent += "Computer wins!";
    computerScore++;
  }

  updateScore();
  endGame();
}

function updateScore() {
  scoreEl.textContent = `Player: ${playerScore} | Computer: ${computerScore}`;
  countEl.textContent = `You've played ${gameCount} times!`;
}

function endGame() {
  buttons.forEach(btn => btn.disabled = true);
  playAgainBtn.style.display = 'inline';
}

playAgainBtn.addEventListener('click', () => {
  result.textContent = 'Choose Rock, Paper, or Scissors';
  buttons.forEach(btn => btn.disabled = false);
  playAgainBtn.style.display = 'none';
});
