/* 
Filename:    yahtzee-score-chart.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-05-11 
Purpose:     Displays and allows the user to score a Yahtzee roll.
*/

const categories = ["Aces", "Twos", "Threes", "Fours", "Fives", "Sixes", "Chance", 
    "3-of-a-Kind", "Four-of-a-Kind", "Full House", "Small Straight", "Large Straight", "Yahtzee"];

let roundsPlayed = 0;

export default function renderYahtzeeScoreChart(element = document.createElement('div'),
    params = {
    score: 0,
    addScore: function () { this.score += this.score; },
    submitScore: function() {console.log("score submitted!")}
  })
  {
    // set the content of the element
    element.innerHTML = `
        <h2>Scores & Charts</h2>
        <ul id="categories"></ul>
        <p></p>

        `;

    for (let category of categories)
    {
        let newCategory = document.createElement("li");
        newCategory.innerHTML = `${category}:`;
        newCategory.addEventListener("click", function(){
            params.addScore
            console.log(this.score);
        });

        document.getElementById("categories").appendChild(newCategory);


    }

    //return the element in case it is needed for further logic
    return element;
  }




