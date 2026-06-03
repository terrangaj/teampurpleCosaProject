"use strict";

import createDiceRender from "./components/dice-roller.js";
import renderLeaderboardList from "./components/leaderboard-list.js";
import { getGlobalThree } from "./lib/scores-service.js";

export default async function renderPigPage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Pig", pageNum: 6 } /*default*/,
) {
  // set the content of the element
  element.innerHTML = `
    <div class="d-flex justify-content-center">
        <h1 class="p-2"><img src="/sp.jpg" class="logo vanilla me-3" alt="Saskpolytech logo" />${params.title}</h1>
    </div>
   
    <div class="position-relative d-flex justify-content-between mt-5" id="game">
          <div id="leaderBoard" class="border border-3 border-secondary rounded" ></div>
        <div id="diceRoll" class="p-2 rounded"></div>
        <div id="stats" class="p-2 float-end border border-3 border-secondary bg-light text-center rounded">
            <h2 class="fw-bold m-3">Current Turn</h2>
            <div class="fw-bold fs-1 text-primary"  id="currScore">0</div>
            <button id="btnBank" class="rollButton btn btn-primary w-75 fw-bold text-uppercase rounded-3 fs-5 order-2 mt-auto">Bank</button>
            <div class="fw-bold fs-3 mt-3" id="totalScore">Total Score: 0/100</div>
    </div>
   
    <!--<div class="invisible">
      <button type="button" data-bs-toggle="modal" data-bs-target="#modalWin" id="winner"></button>
      <button type="button" data-bs-toggle="modal" data-bs-target="#modalLose" id="loser"></button>
    </div>-->


    <div class="modal fade" id="modalWin" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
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
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" id="resetWin">Reset</button>
            </div>
          </div>
        </div>
      </div>

      <div class="modal fade" id="modalLose" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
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
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" id="resetLose">Reset</button>
            </div>
          </div>
        </div>
      </div>
  `;
  const crapsScores = await getGlobalThree("craps-global-scores", {
    sortOrder: "-score",
    paging: { page: params.pageNum, limit: 3 },
  });

  renderLeaderboardList(document.getElementById("leaderBoard"), {
    scores: crapsScores,
  });

  let gameActive = true;
  let currScore = 0;
  let heldScore = 0;
  let totalTurns = 0;
  let totalHolds = 0;

  const sharedParams = {
    diceArray: [5],
    lockable: false,
    doneRoll: function () {
      scoreCheck();
      totalTurns++;
    },
  };

  createDiceRender(document.getElementById("diceRoll"), sharedParams);

  const btn = document.getElementById("btnBank");
  btn.addEventListener("click", bankScore);

  function bankScore() {
    heldScore += currScore;
    currScore = 0;
    totalHolds++;
    document.getElementById("currScore").innerHTML = currScore;
    document.getElementById("totalScore").innerHTML = `Total Score: ${heldScore}/100`;
  }

  let count = 0;
  element.insertAdjacentHTML(
    "beforeend",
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
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" id="btnClose">Close</button>
            </div>
          </div>
        </div>
      </div>`,
  );

  document.getElementById("diceGame").classList.add("text-center");
  document.getElementById("buttons").classList.add("ms-2");
  document.getElementById("buttons").classList.add("mt-5");

  const streak = document.getElementById("streak");

  let firstRoll;
  function scoreCheck() {
    const currentRoll = sharedParams.diceArray[0];

    if (currentRoll === 1) {
      currScore = 0;
    } else {
      currScore += currentRoll;
    }

    document.getElementById("currScore").innerHTML=currScore;
  }

  function resetGame() {
    let gameActive = true;
    let currScore = 0;
    let heldScore = 0;
    let totalTurns = 0;
    let totalHolds = 0;

    document.getElementById("score").innerHTML = `Score : ${score}`;
    document.getElementById("prevRolls").innerHTML = `<h2>Rolls:</h2>`;
    document.getElementById("btnRoll").disabled = false;
  }

  document.getElementById("resetWin").addEventListener("click", resetGame);
  document.getElementById("resetLose").addEventListener("click", resetGame);

  function evaluateStreak() {
    if (winStreak >= allTimeStreak) {
      allTimeStreak = winStreak;

      document.getElementById("allTime").innerHTML =
        `All Time Win Streak: ${allTimeStreak}`;
    }
  }

  function modalWin() {
    document.getElementById("winner").click();
  }

  function modalLose() {
    document.getElementById("loser").click();
  }

  return element;
}
