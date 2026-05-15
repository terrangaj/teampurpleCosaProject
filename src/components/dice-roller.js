"use strict";

/**
 * This method will render the dice for the amount specified. Adds a button that will roll the dice.
 * @param {*} element
 * @param {*} params pass in "numdice: #" where # is the amount of dice you would like. 
 * Create an empty array when calling this method. Add an event listener to one of the dice and add the array change inside.
 * ex. const imgElement2 = document.getElementById("2");
      imgElement2.addEventListener("load", () => {
        console.log("New image has finished loading:", imgElement2.src);
        console.log(diceArray);
      });
 * @returns
 */
export default function createDiceRender(
  element = document.createElement("div"),
  params = { numdice: 5 },
  diceArray = [],
) {
  let diceNum = 1;
  for (let i = 1; i <= params.numdice; i++) {
    element.innerHTML += `
            <img src="/images/dice${i}.png" alt="dice#${i}" id="dice${diceNum++}">
      `;
  }

  element.innerHTML += `
            <button id="btnRoll" class="rollButton">roll Dice</button>
      `;
  for (let i = 0; i < params.numdice; i++) {
    diceArray.push(0);
  }

  const btn = document.querySelector(`.rollButton`);
  console.log(document.querySelector(`.rollButton`))
  btn.addEventListener("click", rollDie);
  function rollDie() {
    const count = diceArray.length;
    for (let i = 1; i <= count; i++) {
      let currentRoll = Math.floor(Math.random() * 6) + 1;
      console.log(document.getElementById(`dice${i}`));
      document.getElementById(`dice${i}`).src = `/images/dice${currentRoll}.png`;
      diceArray[i - 1] = currentRoll;
    }
  }

  return element;
}
