/* 
Filename:    yahtzee-score-chart.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-05-11 
Purpose:     Displays and allows the user to score a Yahtzee roll.
*/

const categories = ["Aces", "Twos", "Threes", "Fours", "Fives", "Sixes", "Chance", 
    "3-of-a-Kind", "Four-of-a-Kind", "Full House", "Small Straight", "Large Straight", "Yahtzee"];

let categoriesFilled = 0;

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
        <h2 id="totalScore">Current Total: 0</h2>

        `;

    for (let category of categories)
    {
        let newCategory = document.createElement("li");
        newCategory.innerHTML = `${category}: `;
        newCategory.addEventListener("click", function(){
            let x = newCategory.innerText.indexOf(":") + 1;
            if(newCategory.innerText.substring(x).trim().length > 0){
                return;
            }

            let pointsScored = params.addScore();
            categoriesFilled += 1;

            this.innerText += " " + pointsScored;
            updateScore(params.score)
            

            if (gameOver()){
                //!Receive user data from session storage, parse JSON string for necessary 
                //! information, add to submit score
                //userID
                //gamerTag
                //profilePicture
                let dateAchieved = new Date();
                //include score
                params.submitScore();
            }
            

        });

        document.getElementById("categories").appendChild(newCategory);

    }

    //return the element in case it is needed for further logic
    return element;
  }


function updateScore(score){
    document.getElementById("totalScore").innerText = `Current Total: ${score}`;
}

function gameOver()
{
    return categoriesFilled === 13;
}

function buildScoreObject(score){
    let userInfo = sessionStorage.getItem("placeholder").json();


    let newEntry = {

    }

    return newEntry;
}

