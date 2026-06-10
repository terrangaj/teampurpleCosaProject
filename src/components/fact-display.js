/* 
Filename:    fact-display.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01
Purpose:     Displays a random fact on the page pulled from a provided JSON file
*/
/** Saved facts from the initial render */
let savedFacts;

/**
 * This function will place a fact display on the webpage based on the given element and
 * an array of fact objects. This array will be saved and used for later use by other
 * functions
 * @param {*} element
 * @param {*} inputFacts
 * @returns
 */
export function renderFactDisplay(
  element = document.createElement("div"),
  inputFacts = [
    {
      fact: "The number 3 in French is 'trois'",
    },
  ],
  /* default - object with: facts object */
) {
  // Save the facts
  savedFacts = inputFacts;
  // Get a random fact and display it
  let rand = Math.floor(Math.random() * savedFacts.length);
  let fact = savedFacts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;

  return element;
}

/**
 * This function will get a random fact and update the given element to display
 * the new fact
 * @param {*} element
 * @returns
 */
export function updateFact(element) {
  let rand = Math.floor(Math.random() * savedFacts.length);
  let fact = savedFacts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;
  return element;
}
