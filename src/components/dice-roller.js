"use strict";

// let points = 0;

function rollDie(currentDice) {
  for (let i = 1; i < currentDice; i++) {
    let currentRoll = Math.floor(Math.random() * 6) + 1;
    const img = document.getElementById(`dice${i}`);
    img.src = `/images/dice${currentRoll}.png`;
  }
}

export default function createDiceRender(
  element = document.createElement("div"),
  params = { numdice: 5 },
) {
  for (let i = 1; i <= params.numdice; i++) {
    element.innerHTML += `

            <img src="/images/dice${i}.png" alt="dice#${i}">
      `;
  }

  return element;
}
