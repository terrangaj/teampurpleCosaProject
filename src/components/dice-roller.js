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
  params = {
    diceArray: [1, 2],
    rolls:0,
    lockable:false,
    doneRoll: function () {
      return;
    },
  },
) {
  let diceHTML = `<div class="d-flex flex-column">`;
  diceHTML += `<div id="diceRoller" class="d-flex flex-row align-items-center justify-content-center 2-100 gap-2 p-3 border border-2 rounded-3 border-secondary position-relative" stlye="min-width:0" id="diceGame" >`;
  for (let i = 1; i <= params.diceArray.length; i++) {
    diceHTML += `
    <div class="dice bg-white d-flex align-items-center justify-content-center p-2" style="flex:1 1 0;min-width:0;max-width:150px;aspect-ratio:1/1; " data-array-index="${i - 1}" >
    <img src="/images/dice${i}.png" alt="dice#${i}" id="dice${i}" style="object-fit:contain;" class="pe-none h-100 w-100">
    </div>`;
  }

  diceHTML += `</div>`;

  diceHTML += `
    <div id="buttons" class="text-center px-3 pb-3 mt-2">
    <button id="btnRoll" class="rollButton btn btn-primary w-100 fw-bold text-uppercase rounded-3 fs-5 order-2 mt-auto" >Roll</button>
    </div>
  `;

  diceHTML += `</div>`;

  element.innerHTML += diceHTML;



  if (params.lockable) {
      element.querySelectorAll(".dice").forEach((dice) => {
          dice.addEventListener("click", ({ target: dice }) =>{
            if (params.rolls > 0){
              dice.classList.toggle("locked");
            }
            
          });
        });
      
    
  }

  const btn = element.querySelector(".rollButton");
  btn.addEventListener("click", diceAnimate);

  function rollDie() {
    params.rolls++;
    let unlocked = element.querySelectorAll(".dice:not(.locked)");
    let unlockedArr = Array.from(unlocked);
    if (unlockedArr.length == 0){
      return;
    }
    for (let i = 0; i < unlockedArr.length; i++) {
      let currentDie = unlockedArr[i];
      let currentRoll = Math.floor(Math.random() * 6) + 1;
      currentDie.querySelector("img").src = `/images/dice${currentRoll}.png`;
      params.diceArray[currentDie.getAttribute("data-array-index")] =
        currentRoll;
    }
    params.doneRoll();
  }

  function diceAnimate(){
    
    let interval = setInterval(shuffleDice, 100);
    setTimeout(()=>{
      clearInterval(interval);
      rollDie();
      document.getElementById("btnRoll").disabled = false;
    }, 500)
  }
  

  function shuffleDice(){
    document.getElementById("btnRoll").disabled = true;
    let unlocked = element.querySelectorAll(".dice:not(.locked)");
    let unlockedArr = Array.from(unlocked);

    for (let i = 0; i<unlockedArr.length; i++){
      let currentDie = unlockedArr[i];
      let currentRoll = Math.floor(Math.random()*6)+1;
      currentDie.querySelector("img").src = `/images/dice${currentRoll}.png`;
    }
  }
  return element;
}
