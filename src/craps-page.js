"use strict";

import renderDiceRoller from "./components/dice-roller.js";
import renderHelpButton from "./components/help-button.js";
import renderLeaderboardList from "./components/leaderboard-list.js";
import { getGlobalThree } from "./lib/scores-service.js";
import { uploadCrapsScore } from "./lib/scores-service.js";
import { renderFactDisplay, updateFact } from "./components/fact-display.js";
import {
  renderSkillTestingQuestion,
  showSkillTestingQuestion,
} from "./components/skill-testing-question.js";
import { getFacts, getRandomQuestion } from "./lib/fact-service.js";

export default async function renderCrapsPage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Craps", pageNum: 6 } /*default*/,
) {
  // set the content of the element
  element.innerHTML = `
    <div class="text-center">
        <h1 id="h1"><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />${params.title}
        </h1>
    </div>

    <div class="position-relative invisible z-100" id="imgDiv">
      <img src="/images/craps-table.png" class="position-absolute z-100"  id="imgTable"/>
    </div>
   
    <div class="d-flex mt-5 z-0 justify-content-center" id="game">
      <div id="leftColumn" class="d-flex flex-column me-5">
        <div id="leaderboardArea" class="border border-2 border-secondary rounded p-2">
          <h5 class="text-center fw-semibold mb-2">Leaderboard</h5>
          <ol id="leaderboardArea" class="list-group list-group-numbered"></ol>
        </div>  
      </div>
      <div id="diceGame"></div>
      <div id="rightColumn" class="d-flex flex-column ms-5 align-self-start">
        <div id="stats" class="border border-2 border-secondary rounded bg-light text-center">
          <h2 class="fw-bold"></h2>
          <p id="streak" class="fw-bold">Current Win Streak: 0</p>
        </div>
        <button type="button" data-bs-toggle="modal" data-bs-target="#exampleModal" class="text-white btn btn-primary mt-3 rounded fw-bold" id="btnTable">
          Rolls Table
        </button>
        <div id="prevRolls" class="border border-2 border-secondary rounded text-center mt-3" style="width:250px">
          <h2>Rolls:</h2>
        </div>
      </div>
    </div>
   
    <div class="invisible">
      <button type="button" data-bs-toggle="modal" data-bs-target="#modalWin" id="winner"></button>
      <button type="button" data-bs-toggle="modal" data-bs-target="#modalLose" id="loser"></button>
    </div>


    <div class="modal fade " id="modalWin" tabindex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" data-bs-backdrop="static" data-bs-keyboard="false" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="exampleModalLongTitle">You Win!</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" id="resetWin2"></button>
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
  <div id="skilltestingquestion"></div>
 
      <div class="modal fade " id="modalLose" tabindex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" data-bs-backdrop="static" data-bs-keyboard="false" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="exampleModalLongTitle">Craps!</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" id="resetLose2"></button>
        </div>
        <div class="modal-body">
                <h1>Craps! You lose!</h1>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" id="resetLose">Reset</button>
        </div>
      </div>
    </div>
  `;

  let score = 0;
  let gameActive = true;
  let winStreak = 0;
  let allTimeStreak = 0;

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser) {
    const result = await fetch(
      `/api/craps-global-scores?user.id=${currentUser.id}&_sort=-score&_per_page=1`,
    );
    if (result.ok) {
      const data = await result.json();
      const scores = data.data || data;
      if (scores.length > 0) allTimeStreak = scores[0].score;
    }
  }

  document
    .getElementById("stats")
    .insertAdjacentHTML(
      "beforeend",
      `<p id="allTime" class="fw-bold">Personal Best: ${allTimeStreak}</p>`,
    );

  const helpParams = {
    helpHTML: `1. Craps is played in rounds. </br>
                </br>
                2. Each round is separated into two phases. </br>
                </br>
                3. The first phase is the come-out. in this phase you will roll 2 dice. If you roll a 2,3 or 12 you have ‘craps’ which automatically loses you the round. if a 7 or 11 is rolled this is called a ‘natural’ which results in winning the round. </br>
                </br>
                4. Any other roll in the first phase will establish your ‘points’ meaning that the rolled number is the amount of points you now have. </br>
                </br>
                5. The second phase will now start. During this phase the shooter will keep rolling their dice until they roll the same number as the point value then you win the round. (ex: If you rolled a 5 in the first phase your points is 5. if you roll another 5 in the second phase you win). </br>
                </br>
                6. If the shooter rolls a 7 during the second phase they will lose the round and will not be able to re roll for that round. </br>`,
  };

  renderHelpButton(document.getElementById("h1"), helpParams);

  const sharedParams = {
    diceArray: [1, 2],
    rolls: 0,
    lockable: false,
    doneRoll: function () {
      scoreCheck();
      updateFact(factDisplay);
      if (sharedParams.diceArray[0] !== 0) {
        if (document.getElementById("prevRolls").childElementCount === 8) {
          const parentDiv = document.getElementById("prevRolls");
          parentDiv.children[2].remove();
          parentDiv.children[2].remove();
          for (let i = 0; i < sharedParams.diceArray.length; i++) {
            let dice = sharedParams.diceArray[i];
            document
              .getElementById("prevRolls")
              .insertAdjacentHTML(
                "beforeend",
                `<img src="/images/dice${dice}.png" alt="${dice}" style="width:90px" class="p-1"/>`,
              );
          }
        } else {
          for (let i = 0; i < sharedParams.diceArray.length; i++) {
            let dice = sharedParams.diceArray[i];
            document
              .getElementById("prevRolls")
              .insertAdjacentHTML(
                "beforeend",
                `<img src="/images/dice${dice}.png" alt="${dice}" style="width:90px" class="p-1"/>`,
              );
          }
        }
      }
      count++;
    },
  };

  document
    .getElementById("prevRolls")
    .insertAdjacentHTML(
      "beforeend",
      `<p id="pointValue" class="fw-bold fs-5 border-top border-2 border-secondary mt-2 pt-2">Point Value: 0</p>`,
    );

  renderDiceRoller(document.getElementById("diceGame"), sharedParams);

  document.getElementById("diceGame").insertAdjacentHTML(
    "beforeend",
    ` 
      <div id="fact">A fact will be displayed here</div>`,
  );

  let count = 1;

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
  document.getElementById("buttons").classList.add("mt-2");

  document.getElementById("imgDiv").onclick = () => {
    document.getElementById("imgDiv").classList.add("invisible");
  };

  let facts = await getFacts();
  let factDisplay = renderFactDisplay(document.getElementById("fact"), facts);
  let stq = renderSkillTestingQuestion(
    document.getElementById("skilltestingquestion"),
  );
  const streak = document.getElementById("streak");

  let firstRoll;
  async function scoreCheck() {
    if (count === 1) {
      gameActive = true;
      firstRoll = sharedParams.diceArray[0] + sharedParams.diceArray[1];
      score += firstRoll;
      if (firstRoll === 7 || firstRoll === 11) {
        gameActive = false;
        winStreak++;
        evaluateStreak();
        streak.innerHTML = `Current Win Streak: ${winStreak}`;
        modalWin();
      } else if (firstRoll === 2 || firstRoll === 3 || firstRoll === 12) {
        gameActive = false;
        let randomQuestion = await getRandomQuestion(facts);
        showSkillTestingQuestion(
          stq,
          correctAnswer,
          incorrectAnswer,
          randomQuestion,
        );
      } else {
        document.getElementById("pointValue").innerHTML =
          `<p id="pointValue">Point Value: ${score}</p>`;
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
        let randomQuestion = await getRandomQuestion(facts);
        showSkillTestingQuestion(
          stq,
          correctAnswer,
          incorrectAnswer,
          randomQuestion,
        );

        //modalLose();
      }
    }
  }

  function resetGame() {
    gameActive = true;
    score = 0;
    firstRoll = null;
    count = 1;

    document.getElementById("pointValue").innerHTML = `Point Value: ${score}`;
    document.getElementById("prevRolls").innerHTML = `<h2>Rolls:</h2>
    <p id="pointValue">Point Value: ${score}</p>`;
    document.getElementById("btnRoll").disabled = false;
  }

  document.getElementById("resetWin").addEventListener("click", resetGame);
  document.getElementById("resetWin2").addEventListener("click", resetGame);
  document.getElementById("resetLose").addEventListener("click", resetGame);
  document.getElementById("resetLose2").addEventListener("click", resetGame);

  function evaluateStreak() {
    if (winStreak >= allTimeStreak) {
      allTimeStreak = winStreak;

      document.getElementById("allTime").innerHTML =
        `Personal Best: ${allTimeStreak}`;
    }
  }

  function modalWin() {
    document.getElementById("winner").click();
  }

  function modalLose() {
    document.getElementById("loser").click();
  }

  /**
   * Correct answer function for the skilltestingquestion
   */
  async function correctAnswer() {
    uploadCrapsScore(winStreak);
    winStreak = 0;
    evaluateStreak();
    streak.innerHTML = `Current Win Streak: ${winStreak}`;
    modalLose();
  }

  /**
   * Incorrect answer function for the skill testing question function
   */
  function incorrectAnswer() {
    winStreak = 0;
    evaluateStreak();
    streak.innerHTML = `Current Win Streak: ${winStreak}`;
    modalLose();
  }

  // render the leaderboard in
  const crapsScores = await getGlobalThree("craps-global-scores", {
    sortOrder: "-score",
    paging: { page: params.pageNum, limit: 3 },
  });
  renderLeaderboardList(document.querySelector("#leaderboardArea"), {
    scores: crapsScores,
  });

  //return the element in case it is needed for further logic
  return element;
}
