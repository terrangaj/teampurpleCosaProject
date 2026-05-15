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
export default function renderPersonalLb(
    element = document.createElement('ol'),/*default - new button element*/
    params = { scores: [] }/* default - object with: Scores empty array */
) {


    

    //use the built-in JS array function 'reduce' to convert the array of product objects in to an HTML string
    //reduce loops through each item in the products array and outputs an HTML string for each then joins them all in several list items
    element.innerHTML = params.scores.reduce((str, p) => `
    ${str}
    <li class="list-group-item d-flex  align-items-center">
        <div class="p-2 flex-grow-1 text-center">${p.dateAchieved}</div>
        <span class = "p-2 badge bg-primary rounded pill">${p.score}</span>
    </li>
    `, '');

    //TODO add code to handle case when there are NO products in the array

    //return the element in case it is needed for further logic
    return element;
}