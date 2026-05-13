/* 
Filename:    yahtzee-count-page.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-05-11 
Purpose:     Displays and allows the user to play a game of Yahtzee Count. 
*/

import renderYahtzeeScoreChart from "./components/yahtzee-score-chart.js"

/**
 * ContactPage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderYahtzeeCountPage(
    element = document.createElement('div'), /*default - new div element*/
    params = { title: 'Yahtzee Count Cheat' } /*default*/
) {
  // set the content of the element
  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />
        ${params.title}</h1>
        <input id="scoreInput" type="text" placeholder="Enter Score Here"/>
        <div id="scoreChart" class="">
        
        </div>
    </div>
    `;

  // pass by reference object to send as params agruement to multiple components
  const sharedParams = {
    score: 0,
    addScore: function (){
        let input = parseInt(document.getElementById("scoreInput").value.trim());
        this.score += input;
        return input;
    },
    submitScore: function(){
        console.log(y);
    }
  };

  renderYahtzeeScoreChart(document.getElementById("scoreChart"), sharedParams);

  //return the element in case it is needed for further logic
  return element;
};
