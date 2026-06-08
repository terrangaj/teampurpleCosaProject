/*
    Filename:    help-button.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-06-08
    Purpose:     Component test
*/
import renderHelpButton from "../../src/components/help-button.js";

// describe("counter component tests", ()=>{
//     it("Slide in can open and close", ()=>{
//         cy.mount(renderHelpButton);
        

//     //     cy.get(".offcanvas").should("not.be.visible");
//     //     cy.get("#helpButton").click();
//     //     cy.get("#offcanvasRight", {timeout: 6000}).should("have.class", "show");
//     //     cy.get("#closeHelp").click();
//     //     cy.get("#offcanvasRight", {timeout: 6000}).should("not.have.class", "show");
//     });
// });

import createDiceRender from "../../src/components/dice-roller.js";
describe("counter component tests", () => {
  it("renders different amounts of dice", () => {
    cy.mount(renderHelpButton);
    cy.get("img", { timeout: 6000 }).should(($items) => {
      expect($items).to.have.length(2);
    });

    cy.mount(createDiceRender, {
      params: { diceArray: [1, 2, 3, 4, 5, 6, 7, 8] },
    });
    cy.get("img", { timeout: 6000 }).should(($items) => {
      expect($items).to.have.length(8);
    });
  });
});
