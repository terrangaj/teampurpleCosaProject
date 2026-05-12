"use strict";

// let points = 0;

function rollDie(currentDice) {
  for (let i = 1; i < currentDice; i++) {
    let currentRoll = Math.floor(Math.random() * 6) + 1;
    const img = document.getElementById(`dice${i}`);
    img.src = `/images/dice${currentRoll}.png`;
  }
}


/**
 * 
 * @param {number} nDice 
 * @returns newDiv
 */
export default function renderDiceBox(nDice) {
  const newDiv = document.createElement("div");

  const spanElem = document.createElement("span");
  spanElem.id = "dice";
  newDiv.appendChild(spanElem);

  for (let i = 1; i < nDiceAmount; i++) {
    let diceImg = document.createElement("img");
    diceImg.id = `dice${i}`;
    diceImg.src = `/images/dice${0}`;
    document.getElementById("dice").appendChild(diceImg);
  }

  return newDiv;
}
