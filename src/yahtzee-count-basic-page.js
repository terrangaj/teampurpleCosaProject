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
        <div>
        
          <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />
          ${params.title} <img id="rules" src="/images/q-icon.svg" alt="Click me for rules" style="width: 45px" /> </h1>

        </div>

        <div class="row">
          <div class="col">
            <div id="leaderBoard" class="border border-3 border-secondary rounded"></div>
          </div>

          <div class="col">
            <div> <h4 id="rolls" class="text-center"> Rolls: 0 </h4> </div>
            <div id="diceRoller"> </div>
            <br/>
            <br/>
            <div id="facts" class="text-center">Fact Placeholder</div>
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
    cheatMode: true,
    rolls: 0,
    numdice: 5,
    diceArray: [0, 0, 0, 0, 0],
    lockable: true,
    doneRoll: function() {
      sharedParams.rolls += 1;
      document.getElementById("rolls").innerHTML = `Rolls: ${sharedParams.rolls}`;
      document.getElementById("scoreInput").value = sharedParams.rolls;
      console.log(document.getElementById("scoreInput").value);
    },
    addScore: function () {
      const PATTERN = /^\d+$/;
      let input = document.getElementById("scoreInput").value.trim();
      sharedParams.rolls = 0;
      document.getElementById("rolls").innerHTML = `Rolls: ${sharedParams.rolls}`;

      for (let i = 1; i < 6; i += 1){
        document.getElementById(`dice${i}`).parentElement.classList.remove("locked");
      }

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

  const yahtzeeScores = await getGlobalThree("yahtzee-count-global-scores", {
  sortOrder: "score",
  paging: { page: params.pageNum, limit: 3 },
});

  document.getElementById("rules").addEventListener("click", () => {
    console.log("rules");
  });

  renderYahtzeeScoreChart(document.getElementById("scoreChart"), sharedParams);
  createDiceRender(document.getElementById("diceRoller"), sharedParams);

  renderLeaderboardList(document.getElementById("leaderBoard"), {
  //replace crapsScores with whatever game
  scores: yahtzeeScores,
});
  //return the element in case it is needed for further logic
  return element;
}