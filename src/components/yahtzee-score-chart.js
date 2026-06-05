/* 
Filename:    yahtzee-score-chart.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-05-11 
Purpose:     Displays and allows the user to score a Yahtzee roll.
*/

/** Array of strings for all categories to score in a Yahtzee game*/
const CATEGORIES = [
  "Ones",
  "Twos",
  "Threes",
  "Fours",
  "Fives",
  "Sixes",
  "Chance",
  "Three-of-a-Kind",
  "Four-of-a-Kind",
  "Full House",
  "Small Straight",
  "Large Straight",
  "Yahtzee",
];

/** Count of how many categories are filled or rounds played. */
let categoriesFilled = 0;

/**
 * This function will create and render a Yahztee Score Chart component in
 * the webpage. This function takes in two parameters, element and params.
 * element is a given HTMLElement where the component will render itself into.
 * params is an object containing variables that will be shared with the page
 * the component is rendered to. It requires a score, an addScore function to
 * return a rolled score to the component, and a submitScore function to determine
 * how the score should be processed on completion.
 * @param {*} element The element the component will render itself into
 * @param {*} params The pass by object which contains the score, addScore function, and submitScore function.
 * @returns The element the component is rendered into.
 */
export default function renderYahtzeeScoreChart(
  element = document.createElement("div"),
  params = {
    score: 0,
    basicMode: false,
    rolls: 0,
    diceArray: [1, 5, 1, 6, 1],
    addScore: function () {
      this.score += 1;
      return 1;
    },
    submitScore: function () {
      return "Score submitted!";
    },
  },
) {
  // Set up the target container to have the designated styling and HTML
  element.classList.add("rounded-5");
  element.classList.add("bg-body-secondary");
  element.innerHTML = `
        <h2 class="text-center">Scores & Charts</h2>
        <h3 id="roundCount" class="text-center">Round 0/13</h2>
        <ul id="categories" class="list-group list-group-flush"></ul>
        <h3 id="totalScore" class="text-center">Current Total: 0</h2>
        `;

  // Create a category that can be clicked on to add score to the game.
  for (let category of CATEGORIES) {
    // Create the category element
    let newCategory = createCategory(category);

    newCategory.classList.add("text-dark");
    // Add the click listener that contains the logic for adding score.
    newCategory.addEventListener("click", function () {
      // First, make sure the element isn't score already.
      // Return and do nothing if the category has already been scored.
      let x = newCategory.innerText.indexOf(":") + 1;
      if (newCategory.innerText.substring(x).trim().length > 0) {
        return;
      }

      if (params.basicMode) {
        if (!verifyScore(this, params.diceArray)){
          return;
        }
      }

      // Get the score from the addScore function.
      let pointsScored = params.addScore();

      // if addScore doesn't return a failing number (-1), run through the
      // scoring logic.
      if (pointsScored !== -1) {
        // Mark a category filled and add to the round count.
        categoriesFilled += 1;
        element.children.namedItem("roundCount").innerText =
          `Round ${categoriesFilled}/13`;

        // Update the category's score and update the total score.
        this.innerText += " " + pointsScored;
        this.classList.add("text-primary");
        this.classList.add("fw-bold");
        this.classList.remove("text-dark");
        updateScore(params.score, element);

        // Once the game is over, run the function that determines how the score
        // should be processed.
        if (gameOver()) {
          let confirmationMessage;
          if(params.submitScore(params.score)){
            confirmationMessage = "Score Submitted";
          } else {
            confirmationMessage = "Must be logged in to submit score";
          }
          element.children.namedItem("roundCount").innerText =
            `Round ${categoriesFilled}/13 - Game Complete!`;
          element.children.namedItem("totalScore").innerHTML +=
            "<br/>" + confirmationMessage;
        }
      }
    });

    // Append the new category to the element with id "categories"
    //element.appendChild(newCategory);
    element.children.namedItem("categories").appendChild(newCategory);
  }

  // Return the element in case it is needed for further logic
  return element;
}

/**
 * This function will update the HTMLElement with the id "totalScore" with
 * a new value that displays the current game's score.
 * @param {*} score The value of the score to update the score total element with.
 * @returns The initial score given.
 */
function updateScore(score, elem) {
  elem.children.namedItem("totalScore").innerText = `Current Total: ${score}`;
  return score;
}

/**
 * This function will determine if the game is over depending on if the
 * categories filled match the maximum amount of 13.
 * @returns True or false depending on if the categories filled match the maximum categories
 */
function gameOver() {
  return categoriesFilled === 13;
}

/**
 * This function will create a category list item element and apply
 * the necessary styling towards the element.
 * @param {*} category The Yahtzee category to display
 * @returns The HTMLElement created
 */
function createCategory(category) {
  let newCategory = document.createElement("li");
  newCategory.innerHTML = `${category}: `;
  newCategory.classList.add("list-group-item");
  newCategory.classList.add("bg-body-secondary");
  return newCategory;
}

/**
 * This function will build a base score object containing the statId, user information,
 * the game, the score achieved, and the date the score was achieved on
 * @param {*} score The final score to use for the object
 * @returns An object containing the information listed.
 */
function buildScoreObject(score) {
  //let userInfo = localStorage.getItem("currentUser").json();
  let userId = 1;
  let gamerTag = "John Doe";
  let avatar = "img_path";

  let newEntry = {
    statid: 0,
    user: { id: userId, gamerTag: gamerTag, avatar: avatar },
    game: "Game",
    score: score,
    dateAchieved: new Date(),
  };

  return newEntry;
}

function verifyScore(e, diceArray) {
  let categoryClicked = e.innerText.split(":")[0];
  let numbersRolled = [0, 0, 0, 0, 0, 0];
  for (let roll of diceArray){
    switch(roll){
      case 1:
        numbersRolled[0] += 1;
        break;
      case 2:
        numbersRolled[1] += 1;
        break;
      case 3:
        numbersRolled[2] += 1;
        break;
      case 4:
        numbersRolled[3] += 1;
        break;
      case 5:
        numbersRolled[4] += 1;
        break;
      case 6:
        numbersRolled[5] += 1;
        break;
    }
  }

  switch(categoryClicked){
    case "Ones":
      if(numbersRolled[0] >= 3){
        return true;
      }
      break;
    case "Twos":
      if(numbersRolled[1] >= 3){
        return true;
      }
      break;
    case "Threes":
      if(numbersRolled[2] >= 3){
        return true;
      }
      break;
    case "Fours":
      if(numbersRolled[3] >= 3){
        return true;
      }
      break;
    case "Fives":
      if(numbersRolled[4] >= 3){
        return true;
      }
      break;
    case "Sixes":
      if(numbersRolled[5] >= 3){
        return true;
      }
      break;
    case "Chance":
      return true;
      break;
    case "Three-of-a-Kind":
      if(numbersRolled.filter((val) => val >= 3).length >= 1){
        return true;
      }
      break;
    case "Four-of-a-Kind":
      if(numbersRolled.filter((val) => val >= 4).length >= 1){
        return true;
      }
      break;
    case "Full House":
      if(numbersRolled.includes(3) && numbersRolled.includes(2)){
        return true;
      }
      break;
    case "Small Straight":
      if(numbersRolled[2] >= 1 && numbersRolled[3] >= 1){
        if(numbersRolled[0] >= 1 && numbersRolled[1] >= 1 
          || numbersRolled[1] >= 1 && numbersRolled[4] >= 1 
          || numbersRolled[4] >= 1 && numbersRolled[5] >= 1){
          return true;
        }
      }
      break;
    case "Large Straight":
      if(numbersRolled.filter((val) => val === 1).length === 5){
        return true;
      }
      break;
    case "Yahtzee":
      if(numbersRolled.filter((val) => val >= 5).length >= 1){
        return true;
      }
      break;
    default:
      return false; 
  }
  return false;
}
