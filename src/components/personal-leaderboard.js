/**
 * Filename: profile-page.js
 * Student: Alexander Haberstock, Carter Miller (TEAMPURPLE2026)
 * Course: COSA195 (Systems Project)
 * DATE: 2026-05-11
 * Purpose: Component to show the personal scoreboard on the user profile page
 */

/**
 * Render function to inject content into an HTML element
 * @param {*} element - css selector of element to inject content
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderPersonalLeaderboard(
    element = document.createElement('ol'),/*default - new button element*/
    params = { scores: [] }/* default - object with: Scores empty array */
) {

    //use the built-in JS array function 'reduce' to convert the array of product objects in to an HTML string
    //reduce loops through each item in the products array and outputs an HTML string for each then joins them all in several list items
    if (params.scores.length === 0) {
        element.innerHTML = `<li class=" d-flex  align-items-center"><span><Strong>No Scores Found</Strong></span></li>`;
    } else {
        element.innerHTML = params.scores.reduce((str, p) => `
        ${str}
        <li class="border border-1 list-group-item m-1 p-2 d-flex bg-light  align-items-center text-dark">
            <div class="p-2 flex-grow-1 text-center">${p.dateAchieved}</div>
            <span class = "p-2 badge bg-primary rounded pill">${p.score}</span>
        </li>
        `, '');
    }

    
    return element;
}