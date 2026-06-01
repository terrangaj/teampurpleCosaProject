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
  params = { numdice: 2, diceArray: [0,0] }
) {
  element.innerHTML +=
  `<div id="diceGame" class="border border-2 border-dark bg-light text-center" style="width:550px"></div>`
  let diceNum = 1;
  for (let i = 1; i <= params.numdice; i++) {
    document.getElementById("diceGame").innerHTML += `
            <img src="/images/dice${i}.png" alt="dice#${i}" id="dice${diceNum++}" >
      `;
  }

  document.getElementById("diceGame").innerHTML += `
            <div id="buttons">
              <button id="btnRoll" class="rollButton text-white bg-primary">Roll Dice</button>
            </div>
      `;
  

  const btn = element.querySelector(`.rollButton`);
  btn.addEventListener("click", rollDie);
  function rollDie() {
    for (let i = 1; i <= params.numdice; i++) {
      let currentRoll = Math.floor(Math.random() * 6) + 1;
      document.getElementById(`dice${i}`).src = `/images/dice${currentRoll}.png`;
      params.diceArray[i - 1] = currentRoll;
    }
  }

  return element;
}
