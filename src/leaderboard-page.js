import { getGlobalThree } from "./lib/scores-service";

/**
 * Leaderboard Page Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default async function renderLeaderboardPage(
  element = document.createElement('div'), /*default - new div element*/
  params = { title: 'Leaderboard' } /*default - object with title property*/
) {
  //set the content for the leaderboard page
  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>

    <div class="container">
        <div class="row">
            <div class="col">
                <h1>hello sigma test</h1>
            </div>
            <div class="col">
                <h1>hello sigma test</h1>
            </div>
        </div>
    </div>
    `;

    //declare products from async fetch sort by title then price both ascending
    const yahtzeeScores = await getGlobalThree("YahtzeeCountGlobalScores",
        {
            sortOrder: '-score',
            paging: {page: params.pageNum, limit:3}
        }
    );
    const crapsScores = await getGlobalThree("CrapsGlobalScores",
        {
            sortOrder: '-score',
            paging: {page: params.pageNum, limit:3}
        }
    );

    console.log(yahtzeeScores);
    console.log(crapsScores);

  //return the element in case it is needed for further logic
  return element;
};