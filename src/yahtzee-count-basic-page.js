/* 
Filename:    yahtzee-count-page.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01 
Purpose:     Displays and allows the user to play a game of Yahtzee Count. 
*/

import renderYahtzeeScoreChart from "./components/yahtzee-score-chart.js";
import { uploadYahtzeeCountScore } from "./lib/scores-service.js";
import renderDiceRoller from "./components/dice-roller.js";
import renderLeaderboardList from "./components/leaderboard-list.js";
import { getGlobalThree } from "./lib/scores-service.js";
import renderHelpButton from "./components/help-button.js";
import { renderFactDisplay, updateFact } from "./components/fact-display.js";
import {
  renderSkillTestingQuestion,
  showSkillTestingQuestion,
} from "./components/skill-testing-question.js";
import { getFacts, getRandomQuestion } from "./lib/fact-service.js";

let score;
/**
 * YahtzeeCountBasicPage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default async function renderYahtzeeCountBasicPage(
  element = document.createElement("div") /*default - new div element*/,
  params = {
    title: "Yahtzee Count",
  } /*default - Yahtzee Count Cheat mode*/,
) {
  // set the content of the element
  element.innerHTML = `
    <div>
        <div id="skilltestingquestion"></div>

        <div class="text-center">
        
          <h1 id="h1"><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />
          ${params.title} 
          </h1>

        </div>

        <div class="row">
          <div class="col">
            <div id="leaderBoard" class="border border-3 border-secondary rounded"></div>
          </div>

          <div class="col">
            <div> <h4 id="rolls" class="text-center">Rolls: 0</h4> </div>
            <div id="diceRoller"> </div>
            <br/>
            <br/>
            <div id="facts" class="text-center">***Fact Placeholder***</div>
          </div>

          <div class="col-3">
            <input id="scoreInput" type="text" class="visually-hidden" placeholder="Enter Score Here"/>
            <div id="scoreChart"> </div>
          </div>

        </div>

        
        
    </div>
    `;

  // pass by reference object to send as params agruement to multiple components
  const sharedParams = {
    score: 0,
    basicMode: false,
    rolls: 0,
    numdice: 5,
    diceArray: [0, 0, 0, 0, 0],
    lockable: true,
    doneRoll: function () {
      document.getElementById("rolls").innerHTML =
        `Rolls: ${sharedParams.rolls}`;
      document.getElementById("scoreInput").value = sharedParams.rolls;
      updateFact(factDisplay);
      //console.log(document.getElementById("scoreInput").value);
    },
    addScore: function () {
      const PATTERN = /^\d+$/;
      let input = document.getElementById("scoreInput").value.trim();
      sharedParams.rolls = 0;
      document.getElementById("rolls").innerHTML =
        `Rolls: ${sharedParams.rolls}`;

      for (let i = 1; i < 6; i += 1) {
        document
          .getElementById(`dice${i}`)
          .parentElement.classList.remove("locked");
      }

      // If the regEx passes (input is a valid number), parse as int and return the value.
      if (PATTERN.test(input)) {
        input = parseInt(input);
        this.score += input;
        score = this.score;
        document.getElementById("scoreInput").value = "";
        return input;
      }
      // If the RegEx fails, return -1 to indicate it failed.
      return -1;
    },
    submitScore: async function (score) {
      let result = await uploadYahtzeeCountScore(score);
      return result;
    },
    finishGame: async function () {
      let randomQuestion = await getRandomQuestion(facts);
      showSkillTestingQuestion(
        stq,
        correctAnswer,
        incorrectAnswer,
        randomQuestion,
      );

      // let confirmationMessage;
      // let submissionResult = await sharedParams.submitScore(sharedParams.score);

      // if (submissionResult) {
      //   confirmationMessage = "Score Submitted";
      // } else {
      //   confirmationMessage =
      //     "You must be logged in to submit a score to the leaderboard";
      // }
      // document.getElementById("roundCount").innerText =
      //   `Round 13/13 - Game Complete!`;
      // document.getElementById("totalScore").innerHTML +=
      //   "<br/> <span class='fs-5'>" + confirmationMessage + "</span>";
    },
  };

  const yahtzeeScores = await getGlobalThree("yahtzee-count-global-scores", {
    sortOrder: "score",
    paging: { page: params.pageNum, limit: 3 },
  });

  const helpParams = {
    helpHTML: `Roll Dice and attempt to score all Yahtzee categories in the least amount of turns as possible
                <br />
                <br />
                Dice can lock and unlocked by clicking on them, locked dice will not be rolled when the roll button is clicked.
                <br />
                <br />
                Once all categories are scored, you must answer a skill-testing question before you submit your score. If you fail, you have to restart and try again!
                <br />
                <br />
                <img src="/public/images/categories-box.png"  style="width: 350px" />  `,
  };

  renderHelpButton(document.getElementById("h1"), helpParams);

  renderYahtzeeScoreChart(document.getElementById("scoreChart"), sharedParams);
  renderDiceRoller(document.getElementById("diceRoller"), sharedParams);

  renderLeaderboardList(document.getElementById("leaderBoard"), {
    //replace crapsScores with whatever game
    scores: yahtzeeScores,
  });

  let facts = await getFacts();
  let factDisplay = renderFactDisplay(document.getElementById("facts"), facts);

  let stq = renderSkillTestingQuestion(
    document.getElementById("skilltestingquestion"),
  );

  //return the element in case it is needed for further logic
  return element;
}

/**
 * Correct answer function for the skilltestingquestion
 */
async function correctAnswer() {
  let submissionResult = await uploadYahtzeeCountScore(score);
  let confirmationMessage;
  if (submissionResult) {
    confirmationMessage = "Score Submitted";
  } else {
    confirmationMessage =
      "You must be logged in to submit a score to the leaderboard";
  }

  endMessage(confirmationMessage);
}

/**
 * Incorrect answer function for the skill testing question function
 */
function incorrectAnswer() {
  let confirmationMessage = "Incorrect Answer - Your score was not submitted";
  endMessage(confirmationMessage)
}
/**
 * Builds the end message for the end of the game
 * @param {*} confirmationMessage message to pass to the score chart submission
 */
function endMessage(confirmationMessage) {
  document.getElementById("roundCount").innerText =
    `Round 13/13 - Game Complete!`;
  document.getElementById("totalScore").innerHTML +=
    "<br/> <span class='fs-5'>" + confirmationMessage + "</span>";
}
