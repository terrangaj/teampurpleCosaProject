/*
    Filename:    yahtzee-count-page.cy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     End To End test Yahtzee Count Page Component
*/

const categories = [
  "Aces",
  "Twos",
  "Threes",
  "Fours",
  "Fives",
  "Sixes",
  "Chance",
  "3-of-a-Kind",
  "Four-of-a-Kind",
  "Full House",
  "Small Straight",
  "Large Straight",
  "Yahtzee",
];

describe('yahtzee count page test', () => {
    beforeEach(() => {
        // Cypress starts out with a blank slate for each test
        // so we must tell it to visit our website with the `cy.visit()` command.
        // Since we want to visit the same URL at the start of all our tests,
        // we include it in our beforeEach function so that it runs before each test
        cy.visit(`http://localhost:5173/yahtzeecountcheat`)
    });


    it('User types in a number and clicks on a category', () => {
        const INPUT_VAL = 10;
        const EXPECTED = categories[0] + ": " + INPUT_VAL;

        cy.get('input').type(`${INPUT_VAL}`)
        cy.get("li").eq(10).click();
        cy.get("li").eq(10).should("have.text", EXPECTED);
        cy.get("h3").first().should("have.text", `Round 1/13`);
        cy.get('input').should("have.value", "");
    });
});
