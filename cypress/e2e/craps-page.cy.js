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

  
  it("Correct Amount of die show", () => {
    const expectedLength = 2; //accounts for the 2 extra objects held alongside the buttons
    cy.get("#diceGame").children("img").should("have.length", expectedLength);
  });

  const expectedInnerText = "Visit Saskatchewan Polytechnic’s website!"

    it('displays the footer underneath', () => {
        cy.get('footer').should('exist')
        //Initial message is rendered
        cy.get('#message').should('have.text', expectedInnerText)

        //Arrows are rendered
        cy.get('#arrowLeft').should('exist')
        cy.get('#arrowRight').should('exist')
    });

  it("Roll button can be clicked to roll dice", () => {
    const expectedInnerText = `Roll Dice`;

    for (let i = 0; i < 3; i++) {
      try {
        cy.get("#dice1").should("have.attr", "src", `/images/dice1.png`);
        cy.get("#dice2").should("have.attr", "src", `/images/dice2.png`);
        cy.get("#btnRoll").should("have.text", expectedInnerText);
        cy.get("#btnRoll").click();
        cy.get("#dice1").should("not.have.attr", "src", `/images/dice1.png`);
        cy.get("#dice2").should("not.have.attr", "src", `/images/dice2.png`);
      } catch (error) {
        cy.visit(`http://localhost:5173/craps`);
      }
      break;
    }
  });

  it("previous rolls table updates", () => {
    cy.get("#btnRoll").click();
    cy.get("#prevRolls").should("have.length", 1);
  });

  it("Rolls table can be displayed", () => {
    const expectedInnerText = "\n  Rolls Table\n";
    cy.get("#btnTable").should("have.text", expectedInnerText);
    cy.get("#exampleModal").should("not.be.visible");
    cy.get("#btnTable").click();
    cy.get("#exampleModal").should("be.visible");
  });

  it("Rolls table can be hidden", () => {
    cy.get("#exampleModal").should("not.be.visible");
    cy.get("#btnTable").click();
    cy.get("#exampleModal").should("be.visible");
    //TODO wait for animation to close rather than hardcoded timeout
    setTimeout(()=>{
    cy.get("#btnClose").click();
    cy.get("#exampleModal").should("not.be.visible");
    }, 2000);
  });
});
