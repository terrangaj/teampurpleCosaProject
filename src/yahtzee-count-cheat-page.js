/* 
Filename:    yahtzee-count-page.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-05-11 
Purpose:     Displays and allows the user to play a game of Yahtzee Count. 
*/

import renderYahtzeeScoreChart from "./components/yahtzee-score-chart.js";
import { uploadYahtzeeCountScore } from "./lib/scores-service.js";
import renderSkillTestingQuestion, {
  showSkillTestingQuestion,
} from "./components/skill-testing-question.js";
import { getFacts, getRandomQuestion } from "./lib/fact-service.js";
import renderFactDisplay, { updateFact } from "./components/fact-display.js";

/**
 * YahtzeeCountPage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default async function renderYahtzeeCountPage(
  element = document.createElement("div") /*default - new div element*/,
  params = {
    title: "Yahtzee Count Cheat",
  } /*default - Yahtzee Count Cheat mode*/,
) {
  // set the content of the element
  element.innerHTML = `
  <div id="skilltestingquestion">
        </div>
    <div class="text-center">
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />
        ${params.title}</h1>
    </div>
    <input id="scoreInput" type="text" placeholder="Enter Score Here"/>
    <div id="scoreChart" class=""> </div>
    <div id="fact"></div>
    `;

  // pass by reference object to send as params agruement to multiple components
  const sharedParams = {
    score: 0,
    basicMode: false,
    addScore: function () {
      const PATTERN = /^\d+$/;
      let input = document.getElementById("scoreInput").value.trim();

      // If the regEx passes (input is a valid number), parse as int and return the value.
      if (PATTERN.test(input)) {
        input = parseInt(input);
        this.score += input;
        document.getElementById("scoreInput").value = "";
        updateFact(factDisplay);
        return input;
      }
      // If the RegEx fails, return -1 to indicate it failed.
      return -1;
    },
    submitScore: function (scoreObject) {
      return uploadYahtzeeCountScore(scoreObject);
    },
    finishGame: async function () {
      document.getElementById("roundCount").innerText =
        `Round 13/13 - Game Complete!`;
      let question = await getRandomQuestion(facts);
      showSkillTestingQuestion(stq, correctAnswer, incorrectAnswer, question);
    },
  };

  renderYahtzeeScoreChart(document.getElementById("scoreChart"), sharedParams);

  let facts = await getFacts();
  let stq = renderSkillTestingQuestion(
    document.getElementById("skilltestingquestion"),
    facts,
  );

  let factDisplay = renderFactDisplay(document.getElementById("fact"), facts);

  //return the element in case it is needed for further logic
  return element;
}

/**
 * STORY 5 - This is the function for when the Skill Testing Question succeeds. Takes over the
 * original functionality of the score submission
 */
function correctAnswer() {
  let confirmationMessage =
    "Correct Answer! But your score cannot be submitted in cheat mode";
  document.getElementById("totalScore").innerHTML +=
    "<br/> <span class='fs-5'>" + confirmationMessage + "</span>";
}

/**
 * STORY 5 - This is called when the skill testing question fails. Calls when we answer
 * a wrong answer
 */
function incorrectAnswer() {
  let confirmationMessage =
    "Incorrect Answer! Although your score cannot be submitted in cheat mode";
  document.getElementById("totalScore").innerHTML +=
    "<br/> <span class='fs-5'>" + confirmationMessage + "</span>";
}
