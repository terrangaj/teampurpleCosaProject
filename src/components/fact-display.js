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
    facts: {
      category: "Test",
      facts: [
        {
          fact: "This is an average lengthed question",
          questions: [
            {
              question: "How long is an average lengthed question?",
              answers: ["One", "Three", "Four", "Six"],
              correctAnswer: 2,
            },
            {
              question: "My question has four answers, what is it?",
              answers: ["Average", "Long", "Short"],
              correctAnswer: 0,
            },
          ],
        },
      ],
    },
    correct: false,
  },
  /* default - object with: facts object */
) {
  let rand = Math.floor(Math.random() * params.facts.facts.length);
  let fact = params.facts.facts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;

  return element;
}

export function updateFact(element, params) {
  let rand = Math.floor(Math.random() * params.facts.facts.length);
  let fact = params.facts.facts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;
  return element;
}
