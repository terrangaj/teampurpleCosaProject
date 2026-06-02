/* 
Filename:    yahtzee-count-page.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01 
Purpose:     Displays and allows the user to play a game of Yahtzee Count. 
*/

import renderYahtzeeScoreChart from "./components/yahtzee-score-chart.js";
import { uploadYahtzeeCountScore } from "./lib/scores-service.js";
import createDiceRender from "./components/dice-roller.js";
import renderLeaderboardList from "./components/leaderboard-list.js";
import { getGlobalThree } from "./lib/scores-service.js";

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
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />
        ${params.title}</h1>

        <div class="row">
          <div class="col-4">
            <div id="leaderBoard" class="border border-3 border-secondary rounded"></div>
          </div>

          <div class="col">
            <div id="diceRoller"> </div>
          </div>

          <div class="col-3">
            <input id="scoreInput" type="text" placeholder="Enter Score Here"/>
            <div id="scoreChart"> </div>
          </div>

        </div>

        
        
    </div>
    `;

  // pass by reference object to send as params agruement to multiple components
  const sharedParams = {
    score: 0,
    rolls: 0,
    numdice: 5,
    diceArray: [0, 0, 0, 0, 0],
    lockable: true,
    doneRoll: function() {
      //Keeps track of how many 1s are rolled, 2s are rolled, etc.
    },
    addScore: function () {
      const PATTERN = /^\d+$/;
      let input = document.getElementById("scoreInput").value.trim();

      // If the regEx passes (input is a valid number), parse as int and return the value.
      if (PATTERN.test(input)) {
        input = parseInt(input);
        this.score += input;
        document.getElementById("scoreInput").value = "";
        return input;
      }
      // If the RegEx fails, return -1 to indicate it failed.
      return -1;
    },
    submitScore: function (scoreObject) {
      return uploadYahtzeeCountScore(scoreObject);
    },
  };

  const crapsScores = await getGlobalThree("craps-global-scores", {
  sortOrder: "-score",
  paging: { page: params.pageNum, limit: 3 },
});

  renderYahtzeeScoreChart(document.getElementById("scoreChart"), sharedParams);
  createDiceRender(document.getElementById("diceRoller"), sharedParams);

  renderLeaderboardList(document.getElementById("leaderBoard"), {
  //replace crapsScores with whatever game
  scores: crapsScores,
});
  //return the element in case it is needed for further logic
  return element;
}