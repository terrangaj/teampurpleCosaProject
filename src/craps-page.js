"use strict";

import createDiceRender from "./components/dice-roller.js";

export default async function renderCrapsPage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Craps", pageNum: 6 } /*default*/,
) {
  // set the content of the element
  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />${params.title}</h1>
        <div></div>
    </div>
    

    <div class="position-relative invisible" id="imgDiv">
      <img src="/images/craps-table.png" class="position-absolute z-10 id="imgTable"/>
    </div>
    <div class="position-relative" id="game">
      <h1 id="Winner" class="invisible position-absolute z-10 border border-2 border-dark bg-light p-3 text-success">YOU WIN!</h1>
      <h1 id="Craps" class="invisible z-10 position-absolute border border-2 border-dark bg-light p-3 text-danger">Craps<br>You lose!</h1>
      <button id="btnReset" class="invisible position-absolute">Reset</button>

    </div>

    <div id="prevRolls" class="border border-2 border-dark bg-primary: grey fixed-bottom" style="width:350px">
      <h2>Rolls:</h2>
    </div>

    
  `;

  let diceArray = [];
  let score = 0;
  let gameActive = true;

  document
    .getElementById("game")
    .insertAdjacentHTML("beforeend", `<p id=score>Score: 0</p>`);
  createDiceRender(element, { numdice: 2 }, diceArray);

  let count = 0;
  const imgElement = document.getElementById("dice1");
  const imgElement2 = document.getElementById("dice2");
  imgElement2.addEventListener("load", () => {
    scoreCheck();

    if (diceArray[0] !== 0) {
      if (document.getElementById("prevRolls").childElementCount === 7) {
        const parentDiv = document.getElementById("prevRolls");
        parentDiv.children[1].remove();
        parentDiv.children[1].remove();
        for (let i = 0; i < diceArray.length; i++) {
          let dice = diceArray[i];
          document
            .getElementById("prevRolls")
            .insertAdjacentHTML(
              "beforeend",
              `<img src="/images/dice${dice}.png" alt="${dice}" style="width:140px"/>`,
            );
        }
      } else {
        let roll = [];
        for (let i = 0; i < diceArray.length; i++) {
          let dice = diceArray[i];
          document
            .getElementById("prevRolls")
            .insertAdjacentHTML(
              "beforeend",
              `<img src="/images/dice${dice}.png" alt="${dice}" style="width:140px"/>`,
            );
        }
      }
    }
    count++;
  });

  element.insertAdjacentHTML(
    "beforeend",
    `
  <button id="btnTable">Rolls Table</button>`,
  );

  document.getElementById("btnTable").onclick = () => {
    document.getElementById("imgDiv").classList.remove("invisible");
  };

  document.getElementById("imgDiv").onclick = () => {
    document.getElementById("imgDiv").classList.add("invisible");
  };

  let firstRoll;
  function scoreCheck() {
    if (count === 1) {
      gameActive = true;
      firstRoll = diceArray[0] + diceArray[1];
      if (
        diceArray[0] + diceArray[1] === 7 ||
        diceArray[0] + diceArray[1] === 11
      ) {
        gameActive = false;
        document.getElementById("Winner").classList.remove("invisible");
        score = 0;
      } else if (
        diceArray[0] + diceArray[1] === 2 ||
        diceArray[0] + diceArray[1] === 3 ||
        diceArray[0] + diceArray[1] === 12
      ) {
        gameActive = false;
        document.getElementById("Craps").classList.remove("invisible");
      } else {
        score += diceArray[0] + diceArray[1];
        document.getElementById("score").innerHTML = `<p>Score: ${score}`;
      }
    } else {
      if (diceArray[0] + diceArray[1] === firstRoll) {
        gameActive = false;
        document.getElementById("Winner").classList.remove("invisible");
      } else if (diceArray[0] + diceArray[1] === 7) {
        gameActive = false;
        document.getElementById("Craps").classList.remove("invisible");
      } else {
        score += diceArray[0] + diceArray[1];
        document.getElementById("score").innerHTML = `<p>Score: ${score}`;
      }
    }
    if (!gameActive) {
      document.getElementById("btnRoll").disabled = true;
      const button = document.getElementById("btnReset");
      button.classList.remove("invisible");

      button.style.top = "50%";
      button.style.left = "50%";
      button.style.transform = "translate(-50%, -50%)";
      button.style.zIndex = "9";

      const win = document.getElementById("Winner");
      const craps = document.getElementById("Craps");

      win.style.top = "50%";
      win.style.left = "50%";
      win.style.transform = "translate(-50, 300%)";
      craps.style.top = "50%";
      craps.style.left = "50%";
      craps.style.transform = "translate(-50, 300%)";
    } else {
      document.getElementById("btnRoll").disabled = false;
      const button = document.getElementById("btnReset");
      button.classList.add("invisible");
    }
  }

  document.getElementById("btnReset").addEventListener("click", () => {
    gameActive = true;
    score = 0;
    document.getElementById("score").innerHTML = `<p>Score: ${score}`;
    document.getElementById("prevRolls").innerHTML = `<h2>Rolls:</h2>`;
    document.getElementById("btnRoll").disabled = false;
    document.getElementById("Winner").classList.add("invisible");
    document.getElementById("btnReset").classList.add("invisible");
    document.getElementById("Craps").classList.add("invisible");
  });

  //call to render the product-list component in the list-group ol element, pass the products to render in the params

  //return the element in case it is needed for further logic
  return element;
}
