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
import renderPersonalLeaderboard from "./components/personal-leaderboard.js";

/**
 * YahtzeeCountBasicPage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderYahtzeeCountBasicPage(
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

        <div id="diceRoller">

        <div id="leaderboard">

        <input id="scoreInput" type="text" placeholder="Enter Score Here"/>
        <div id="scoreChart" class="">
        
        </div>
    </div>
    `;

  // pass by reference object to send as params agruement to multiple components
  const sharedParams = {
    score: 0,
    rolls: 0,
    numdice: 5,
    diceArray: [0, 0, 0, 0, 0],
    savedDiceArray: [],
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

  renderYahtzeeScoreChart(document.getElementById("scoreChart"), sharedParams);
  createDiceRender(document.getElementById("diceRoller"), sharedParams);
  renderPersonalLeaderboard(document.getElementById("leaderboard"))
  //return the element in case it is needed for further logic
  return element;
}