/* 
Filename:    fact-display.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01
Purpose:     Displays a random fact on the page pulled from a provided JSON file
*/
let savedFacts;

export default function renderFactDisplay(
  element = document.createElement("div"),
  inputFacts = [
    {
      fact: "The number 3 in French is 'trois'",
    },
  ],
  /* default - object with: facts object */
) {
  savedFacts = inputFacts;
  let rand = Math.floor(Math.random() * savedFacts.length);
  let fact = savedFacts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;

  return element;
}

export function updateFact(element) {
  let rand = Math.floor(Math.random() * savedFacts.length);
  let fact = savedFacts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;
  return element;
}
