import { getGlobalThree } from "./lib/scores-service";
import renderLeaderboardList from "./components/leaderboard-list";

/**
 * Leaderboard Page Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default async function renderLeaderboardPage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Leaderboard" } /*default - object with title property*/,
) {
  //set the content for the leaderboard page
  element.innerHTML = `
    <div class="text-center">
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>

    <div class="container">
        <div class="row">
            <div class="col">
                <h1 class="text-center">Yahtzee Count Scores</h1>
                <ol id= "YahtzeeCountList" class = "list-group list-group-numbered">
                </ol>
            </div>
            <div class="col">
                <h1 class="text-center">Craps Win Streaks</h1>
                <ol id = "CrapsList" class = "list-group list-group-numbered">
                </ol>
            </div>
        <div class="row">
            <div class="col">
                <h1 class="text-center">Pig Scores</h1>
                <ol id = "PigList" class = "list-group list-group-numbered">
                </ol>
            </div>
            <div class="col">
                <h1 class="text-center">Big Pig Scores</h1>
                <ol id = "BigPigList" class = "list-group list-group-numbered">
                </ol>
            </div>
        </div>
        </div>
    </div>
    `;

  //declare products from async fetch sort by title then price both ascending
  const yahtzeeScores = await getGlobalThree("yahtzee-count-global-scores", {
    sortOrder: "score",
    paging: { page: params.pageNum, limit: 3 },
  });
  const crapsScores = await getGlobalThree("craps-global-scores", {
    sortOrder: "-score",
    paging: { page: params.pageNum, limit: 3 },
  });
  const pigScores = await getGlobalThree("pig-global-scores", {
    sortOrder: "-score",
    paging: { page: params.pageNum, limit: 3 },
  });
  const bigPigScores= await getGlobalThree("big-pig-global-scores", {
    sortOrder: "-score",
    paging: { page: params.pageNum, limit: 3 },
  });

  console.log(yahtzeeScores);
  console.log(crapsScores);

  renderLeaderboardList(document.querySelector("#YahtzeeCountList"), {
    scores: yahtzeeScores,
  });
  renderLeaderboardList(document.querySelector("#CrapsList"), {
    scores: crapsScores,
  });
  renderLeaderboardList(document.querySelector("#PigList"), {
    scores: pigScores,
  });
  renderLeaderboardList(document.querySelector("#BigPigList"), {
    scores: bigPigScores,
  });


  //return the element in case it is needed for further logic
  return element;
}
