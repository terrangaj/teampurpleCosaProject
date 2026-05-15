/*
    Filename:    yahtzee-score-chart.cy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     Test Yahtzee Score Chart component
*/

import renderYahtzeeScoreChart from "../../src/components/yahtzee-score-chart.js";

describe("yahtzee score chart component tests", () => {
  it("adds 1 to category when clicked", () => {
    cy.mount(renderYahtzeeScoreChart);

    const EXPECTED = "Aces: 1";

    cy.get("li").first().click();
    cy.get("li").first().should("have.text", EXPECTED);
  });
});
