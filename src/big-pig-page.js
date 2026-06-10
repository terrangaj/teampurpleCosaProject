"use strict";

import createDiceRender from "./components/dice-roller.js";
import renderLeaderboardList from "./components/leaderboard-list.js";
import { uploadBigPigScore, getGlobalThree } from "./lib/scores-service.js";
import renderHelpButton from "./components/help-button.js";

import { renderFactDisplay, updateFact } from "./components/fact-display.js";
import {
  renderSkillTestingQuestion,
  showSkillTestingQuestion,
} from "./components/skill-testing-question.js";
import { getFacts, getRandomQuestion } from "./lib/fact-service.js";


export default async function renderBigPigPage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Big Pig", pageNum: 7 } /*default*/,
) {
  // set the content of the element
  element.innerHTML = `
    <div class="d-flex ">
        <h1 id="h1" class="p-2"><img src="/sp.jpg" class="logo vanilla me-3" alt="Saskpolytech logo" />${params.title}</h1>
    </div>
    <div id="skilltestingquestion"></div> 
   
    <div class="position-relative d-flex justify-content-between mt-5" id="game">
          <div id="leaderBoard" class="border border-3 border-secondary rounded" ></div>
        <div id="diceRoll" class="p-2 rounded"></div>
        <div id="stats" class="p-2 float-end border border-3 border-secondary bg-light text-center rounded">
            <h2 class="fw-bold m-3">Current Turn</h2>
            <div class="fw-bold fs-1 text-primary"  id="currScore">0</div>
            <button id="btnBank" class="rollButton btn btn-primary w-75 fw-bold text-uppercase rounded-3 fs-5 order-2 mt-auto">Bank</button>
            <div class="fw-bold fs-3 mt-3" id="totalScore">Total Score: 0/100</div>
            <div class="d-flex justify-content-center fw-bold fs-3 mt-3" id="totalScore">
              <div id="rollDisp" class="p-2 border-right border-3 border-secondary">Rolls: 0</div>
              <div id="bankDisp" class="p-2">Banks: 0</div>
            </div>
    </div>
   
    <div class="invisible">
      <button type="button" data-bs-toggle="modal" data-bs-target="#modalWin" id="win"></button>
    </div>

    <div class="modal fade " id="modalWin" tabindex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="exampleModalLongTitle">You Win!</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
                <h1>WINNER!<br>Your score has been submitted</h1>

        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" id="resetWin">play again</button>
        </div>
      </div>
    </div>
  </div>
</div>
  `;
  async function updateLeaderboard(){
    const bigPigScores = await getGlobalThree("big-pig-global-scores", {
      sortOrder: "-score",
      paging: { page: params.pageNum, limit: 3 },
    });

    renderLeaderboardList(document.getElementById("leaderBoard"), {
      scores: bigPigScores,
    });
  }

  document.getElementById("diceRoll").insertAdjacentHTML(
    "beforeend",
    ` 
      <div id="fact">A fact will be displayed here</div>`,
  );

  updateLeaderboard();



  let currScore = 0;
  let heldScore = 0;
  let totalTurns = 0;
  let totalHolds = 0;
  let turnsSinceLastHold = 0;

const helpParams = {helpHTML: `1. The player will continually roll a dice until
they score 100 points.<br><br> 2. Every dice roll adds the face value of the die
to your current turn score, except for ones and double numbers. ones will set
the current turn score back to 0 if it is only on a single die face. double
numbers will add twice the count of the sum of the 2 numbers with double 1s
adding 25 to the score<br><br> 3. At any point the player can bank their current
turn score which will add it to their total score and reset their current turn
score back to 0. <br><br> 4. final scores are determined by the amount of banks
divided by the ammount of rolls<br><br> 5. Try to reach 100 points using the
fewest banks possible! <br><br> `};
  renderHelpButton(document.getElementById("h1"),helpParams);

  const sharedParams = {
    diceArray: [5, 5],
    lockable: false,
    doneRoll: function () {
      scoreCheck();
      updateFact(factDisplay);
    },
  };

  createDiceRender(document.getElementById("diceRoll"), sharedParams);

  const btn = document.getElementById("btnBank");
  btn.addEventListener("click", bankScore);
  btn.disabled = true;
  let facts = await getFacts();
  let factDisplay = renderFactDisplay(document.getElementById("fact"), facts);
  let stq = renderSkillTestingQuestion(
    document.getElementById("skilltestingquestion"),
  );

  function updateScreen(){
    document.getElementById("currScore").innerHTML = currScore;
    document.getElementById("totalScore").innerHTML =`Total Score: ${heldScore}/100`;

    document.getElementById("bankDisp").innerHTML = `Banks: ${totalHolds}`;
    document.getElementById("rollDisp").innerHTML =`Rolls: ${totalTurns + turnsSinceLastHold}`;
  }

  function bankScore() {
    heldScore = heldScore + currScore > 100 ? 100 : heldScore + currScore;
    currScore = 0;
    turnsSinceLastHold += totalTurns;
    totalTurns = 0;
    totalHolds++;
    btn.disabled = true;
    updateScreen();
    if (heldScore >= 100) {
      gameEnd();
    }
  }

  async function gameEnd() {
  let randomQuestion = await getRandomQuestion(facts);
          showSkillTestingQuestion(
            stq,
            correctAnswer,
            incorrectAnswer,
            randomQuestion,
          );
  }

  function correctAnswer(){
    modalEnd();
  }

  function incorrectAnswer(){
    resetGame();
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

  function scoreCheck() {
    const firstRoll = sharedParams.diceArray[0];
    const secondRoll = sharedParams.diceArray[1];

    switch (firstRoll) {
      case 1:
        if (secondRoll === 1) {
          currScore += 25;
          totalTurns++;
          btn.disabled = false;
        } else {
          currScore = 0;
          totalTurns = 0;
          btn.disabled = true;
        }
        if (currScore + heldScore >= 100) {
          bankScore();
        }
        updateScreen();
        break;

      default:
        if (secondRoll === 1) {
          currScore = 0;
          totalTurns = 0;
          btn.disabled = true;
        } else {
          currScore +=
            firstRoll === secondRoll ? firstRoll * 4 : firstRoll + secondRoll;
          totalTurns++;
          btn.disabled = false;
        }
        if (currScore + heldScore >= 100) {
          bankScore();
        }
        updateScreen();
        break;
    }

    document.getElementById("currScore").innerHTML = currScore;
  }

  function resetGame() {
    currScore = 0;
    heldScore = 0;
    totalTurns = 0;
    totalHolds = 0;
    turnsSinceLastHold = 0;
    updateLeaderboard();
    updateScreen();

    btn.disabled = true;
  }

  document.getElementById("resetWin").addEventListener("click", resetGame);

  function modalEnd() {
    uploadBigPigScore(Math.floor((turnsSinceLastHold / totalHolds)*100)/100);
    resetGame();
    document.getElementById("win").click();
  }

  return element;
}
