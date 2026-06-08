/* 
Filename:    fact-display.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01
Purpose:     Displays a random fact on the page pulled from a provided JSON file
*/
let facts;

export default function renderFactDisplay(
  element = document.createElement("div"),
  params = {
      "fact": "The number 3 in French is 'trois'"
  },
  /* default - object with: facts object */
) {
  let rand = Math.floor(Math.random() * params.facts.length);
  let fact = params.facts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;

  return element;
}

export function updateFact(element, params) {
  let rand = Math.floor(Math.random() * params.facts.length);
  let fact = params.facts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;
  return element;
}
