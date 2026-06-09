/*
    Filename:    yahtzee-score-chart.cy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     Test Yahtzee Score Chart component
*/

import renderYahtzeeScoreChart from "../../src/components/yahtzee-score-chart.js";

const CATEGORIES = [
  "Ones",
  "Twos",
  "Threes",
  "Fours",
  "Fives",
  "Sixes",
  "Chance",
  "Three-of-a-Kind",
  "Four-of-a-Kind",
  "Full House",
  "Small Straight",
  "Large Straight",
  "Yahtzee",
];

describe("yahtzee score chart component tests", () => {
  it("adds 1 to category when clicked, game finishes after 13 rounds", () => {
    cy.mount(renderYahtzeeScoreChart);

    for (let i = 0; i < 12; i += 1) {
      const EXPECTED = CATEGORIES[i] + ": " + 1;

      cy.get("li").eq(i).click();
      cy.get("li").eq(i).should("have.text", EXPECTED);
      cy.get("h3")
        .first()
        .should("have.text", `Round ${i + 1}/13`);
    }

    cy.get("li").eq(12).click();
    cy.get("li")
      .eq(12)
      .should("have.text", CATEGORIES[12] + ": " + 1);
    cy.get("h3").first().should("have.text", "Round 13/13 - Game Complete!");
    cy.get("h3")
      .last()
      .should("have.text", "Current Total: 13 Score submitted!");
  });
});
