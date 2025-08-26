let player ={
   name: "Tomal Paul",
   chips: 148 
}
let cards = []
let sum = 0;
let blackjack = false;
let isAlive = false;
let message = "";
let cardEl = document.querySelector(".cards-el");
let sumEl = document.querySelector(".sum-el");
let wantsToPlayEl = document.querySelector(".wanttoplay")
let playerEl = document.getElementById("player-el");

playerEl.textContent = player.name + " $" + player.chips

function getRendomCard() {
   let randomNumber = Math.floor(Math.random() * 13) + 1;
   if (randomNumber > 10) {
      return 10;
   } else if (randomNumber === 1) {
      return 11;
   } else {
      return randomNumber;
   }
}

function startGame() {
   isAlive = true;
   blackjack = false;
   let firstCard = getRendomCard();
   let secondCard = getRendomCard();
   cards = [firstCard, secondCard];
   sum = firstCard + secondCard;
   renderGame();
}


function renderGame() {

   cardEl.textContent = "Cards: ";

   for (let i = 0; i < cards.length; i++) {
      cardEl.textContent += cards[i] + " "
   }

   sumEl.textContent = "Sum: " + sum;

   if (sum <= 20) {
      message = "Do you need another card?";
   } else if (sum === 21) {
      message = "Yeyyyyy! You got BlackJack"
      blackjack = true;
   } else {
      message = "You lose the game!!!";
      isAlive = false;
   }
   wantsToPlayEl.textContent = message;
}


function newCard() {
   if (isAlive === true && blackjack === false) {
      let newCard = getRendomCard();
      sum += newCard;
      cards.push(newCard)
      renderGame();
   }
}