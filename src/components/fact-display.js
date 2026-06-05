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
          ],
        },
      ],
    },
    correct: false,
  },
  /* default - object with: facts object */
) {
  savedFacts = params.facts;
  let rand = Math.floor(Math.random() * savedFacts.facts.length);
  let fact = savedFacts.facts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;

  return element;
}

export function updateFact(element) {
  let rand = Math.floor(Math.random() * savedFacts.facts.length);
  let fact = savedFacts.facts[rand].fact;

  element.innerHTML = `
  <p><em>${fact}</em></p>
  `;
  return element;
}
