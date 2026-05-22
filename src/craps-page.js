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
    

    <div class="position-relative invisible z-100" id="imgDiv">
      <img src="/images/craps-table.png" class="position-absolute z-100"  id="imgTable"/>
    </div>
    
    <div class="position-relative d-flex justify-content-center align-items-center vh-75 mt-5 z-0" id="game">
      <h1 id="Winner" class="invisible position-absolute z-10 border border-2 border-dark bg-light p-3 text-success">YOU WIN!</h1>

      <h1 id="Craps" class="invisible z-10 position-absolute border border-2 border-dark bg-light p-3 text-danger">Craps<br>You lose!</h1>
      <button id="btnReset" class="invisible position-absolute">Reset</button>
      <div id="diceGame" class="border border-2 border-dark bg-light" style="width:550px">
      </div>
      <div id="stats" class="float-end border border-2 border-dark bg-light ms-5 text-center " style="width:250px">
        <h2 class="fw-bold">Stats:</h2>
        <p id="streak">Current Win Streak: 0</p>
      </div>
    </div>
    

    <div id="prevRolls" class="border border-2 border-dark bg-primary: grey fixed-bottom mb-5 ms-5 text-center" style="width:250px">
      <h2>Rolls:</h2>
    </div>

    <div class="invisible">
      <button type="button" data-bs-toggle="modal" data-bs-target="#modalWin" id="winner"></button>
      <button type="button" data-bs-toggle="modal" data-bs-target="#modalLose" id="loser"></button>
    </div>


    <div class="modal fade" id="modalLose" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-sm">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="exampleModalLabel">Craps Rolls Table</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <h1>WINNER!</h1>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Reset</button>
            </div>
          </div>
        </div>
      </div>

      <div class="modal fade" id="modalWin" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-sm">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="exampleModalLabel">Craps Rolls Table</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <h1>Craps! You lose!</h1>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Reset</button>
            </div>
          </div>
        </div>
      </div>
  `;

  let score = 0;
  let gameActive = true;
  let winStreak = 0;
  let allTimeStreak = 0;

  document.getElementById("stats").insertAdjacentHTML("beforeend", `<p id="allTime">All Time Win Streak: ${allTimeStreak}</p>`);

  const sharedParams = {
    numdice:2,
    diceArray: [0,0]
  };
  

  document
    .getElementById("diceGame")
    .insertAdjacentHTML("afterbegin", `<p id=score>Score: 0</p>`);
  createDiceRender(document.getElementById("diceGame"), sharedParams);

  let count = 0;
  const imgElement2 = document.getElementById("dice2");
  imgElement2.addEventListener("load", () => {
    scoreCheck();

    if (sharedParams.diceArray[0] !== 0) {
      if (document.getElementById("prevRolls").childElementCount === 7) {
        const parentDiv = document.getElementById("prevRolls");
        parentDiv.children[1].remove();
        parentDiv.children[1].remove();
        for (let i = 0; i < sharedParams.diceArray.length; i++) {
          let dice = sharedParams.diceArray[i];
          document
            .getElementById("prevRolls")
            .insertAdjacentHTML(
              "beforeend",
              `<img src="/images/dice${dice}.png" alt="${dice}" style="width:90px" class="mb-3"/>`,
            );
        }
      } else {
        for (let i = 0; i < sharedParams.diceArray.length; i++) {
          let dice = sharedParams.diceArray[i];
          document
            .getElementById("prevRolls")
            .insertAdjacentHTML(
              "beforeend",
              `<img src="/images/dice${dice}.png" alt="${dice}" style="width:90px"/>`,
            );
        }
      }
    }
    count++;
  });

  document.getElementById("buttons").insertAdjacentHTML(
    "beforeend",
    `
  <button type="button" data-bs-toggle="modal" data-bs-target="#exampleModal">
  Rolls Table
</button>`
  );

  element.insertAdjacentHTML(
    'beforeend', 
    `
      <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="exampleModalLabel">Craps Rolls Table</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <img src="/images/craps-table.png" class="img-fluid"  id="imgTable"/>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>`
  );



  document.getElementById("diceGame").classList.add("text-center");
  document.getElementById("buttons").classList.add("ms-2");
  document.getElementById("buttons").classList.add("mt-5");

  document.getElementById("btnTable").onclick = () => {
    document.getElementById("imgDiv").classList.remove("invisible");
  };

  document.getElementById("imgDiv").onclick = () => {
    document.getElementById("imgDiv").classList.add("invisible");
  };

  const streak = document.getElementById("streak");

  let firstRoll;
  function scoreCheck() {
    if (count === 1) {
      gameActive = true;
      firstRoll = sharedParams.diceArray[0] + sharedParams.diceArray[1];
      score += firstRoll;
      if (
        firstRoll === 7 ||
        firstRoll === 11
      ) {
        gameActive = false;
        winStreak++;
        evaluateStreak();
        streak.innerHTML = `Current Win Streak: ${winStreak}`;
        modalWin();

      } else if (
        firstRoll === 2 ||
        firstRoll === 3 ||
        firstRoll=== 12
      ) {
        gameActive = false;
        winStreak = 0;
        evaluateStreak();
        streak.innerHTML = `Current Win Streak: ${winStreak}`;
        modalLose();
      } else {
        document.getElementById("score").innerHTML = `<p>Score: ${score}`;
      }
    } else {
      if (sharedParams.diceArray[0] + sharedParams.diceArray[1] === firstRoll) {
        gameActive = false;
        winStreak++;
        evaluateStreak();
        streak.innerHTML = `Current Win Streak: ${winStreak}`;
        modalWin();
      } else if (sharedParams.diceArray[0] + sharedParams.diceArray[1] === 7) {
        gameActive = false;
        winStreak = 0;
        evaluateStreak();
        streak.innerHTML = `Current Win Streak: ${winStreak}`;
        modalLose();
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
    firstRoll = null;
    count = 1;
    document.getElementById("score").innerHTML = `<p>Score: ${score}`;
    document.getElementById("prevRolls").innerHTML = `<h2>Rolls:</h2>`;
    document.getElementById("btnRoll").disabled = false;
    document.getElementById("Winner").classList.add("invisible");
    document.getElementById("btnReset").classList.add("invisible");
    document.getElementById("Craps").classList.add("invisible");
  });

  function evaluateStreak(){
    if (winStreak >= allTimeStreak){
    allTimeStreak = winStreak;

    document.getElementById("allTime").innerHTML = `All Time Win Streak: ${allTimeStreak}`;
  }


  function modalWin(){
    document.getElementById("winner").click();
  }

  function modalLose(){
    document.getElementById("loser").click();
  }

  
  }

  //call to render the product-list component in the list-group ol element, pass the products to render in the params

  //return the element in case it is needed for further logic
  return element;
}



