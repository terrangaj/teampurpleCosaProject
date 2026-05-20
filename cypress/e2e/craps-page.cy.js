/*
    Filename:    craps-page.cy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-20
    Purpose:     End to End test Product Page Component
*/

describe("craps page tests", () => {
  beforeEach(() => {
    // Cypress starts out with a blank slate for each test
    // so we must tell it to visit our website with the `cy.visit()` command.
    // Since we want to visit the same URL at the start of all our tests,
    // we include it in our beforeEach function so that it runs before each test

    //PRE-CONDITION - reload page before each test
    cy.visit(`http://localhost:5173/craps`);
  });

  it("Roll button can be clicked to roll dice", () => {
        const expectedInnerText = `Roll Dice`;
    cy.get("#btnRoll").should("have.text", expectedInnerText)
  });

  it("previous rolls table updates", () => {
    cy.get("#btnRoll").click()
    cy.get("#prevRolls").should("have.length",1);
  });

  it("Rolls table can be displayed", () => {
    const expectedInnerText = `Rolls Table`;
    cy.get("#btnTable").should("have.text", expectedInnerText)
    cy.get("#imgDiv").should("have.class","invisible")
    cy.get("#btnTable").click()
    cy.get("#imgDiv").should("not.have.class","invisible")
  });

  it("Rolls table can be hidden", () => {
    cy.get("#imgDiv").should("have.class","invisible")
    cy.get("#btnTable").click()
    cy.get("#imgDiv").should("not.have.class","invisible")
    cy.get("#imgTable").click()
    cy.get("#imgDiv").should("have.class","invisible")
  });

});
