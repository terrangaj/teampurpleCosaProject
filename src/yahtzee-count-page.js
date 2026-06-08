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
import { getFacts, getQuestion } from "./lib/fact-service.js";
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
    <div>
        <div id="skilltestingquestion">
        </div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />
        ${params.title}</h1>
        <input id="scoreInput" type="text" placeholder="Enter Score Here"/>
        <div id="scoreChart" class="">
        
        </div>
        
        <div id="fact"></div>
    </div>
    `;

  // pass by reference object to send as params agruement to multiple components
  const sharedParams = {
    score: 0,
    addScore: function () {
      const PATTERN = /^\d+$/;
      let input = document.getElementById("scoreInput").value.trim();

      // If the regEx passes (input is a valid number), parse as int and return the value.
      if (PATTERN.test(input)) {
        input = parseInt(input);
        this.score += input;
        document.getElementById("scoreInput").value = "";
        updateFact(document.getElementById("fact"), factsSharedParams);
        return input;
      }
      // If the RegEx fails, return -1 to indicate it failed.
      return -1;
    },
    submitScore: async function (scoreObject) {
      let result = await showSkillTestingQuestion(stq, factsSharedParams);
      if (result === 1) {
        return uploadYahtzeeCountScore(scoreObject);
      }
      else
        {
          return "You fricken blow";
        }
    },
  };

  renderYahtzeeScoreChart(document.getElementById("scoreChart"), sharedParams);

  let factsSharedParams = { facts: await getFacts()};
  let questionSharedParams = {questions: await getQuestion("f1")};
  let stq = renderSkillTestingQuestion(
    document.getElementById("skilltestingquestion"),
    questionSharedParams,
  );

  renderFactDisplay(document.getElementById("fact"), factsSharedParams);

  //return the element in case it is needed for further logic
  return element;
}
