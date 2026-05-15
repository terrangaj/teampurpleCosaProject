/*
    Filename:    personal-leaderbord.cy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     Test Personal Leaderboard Component
*/
import renderPersonalLbList from "../../src/components/personal-leaderboard";
import textScores from "../fixtures/craps-global-scores.json";

describe("counter component tests", () => {
  it("displays the scores accurately when loaded", () => {
    //render the component by itself in the /support/component-index.html
    cy.mount(renderPersonalLbList);

    
  });
});
