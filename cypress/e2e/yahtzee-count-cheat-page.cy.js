/*
    Filename:    yahtzee-count-page.cy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     End To End test Yahtzee Count Page Component
*/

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

const OFFSET = 11;

describe("yahtzee count page test", () => {
  beforeEach(() => {
    // Cypress starts out with a blank slate for each test
    // so we must tell it to visit our website with the `cy.visit()` command.
    // Since we want to visit the same URL at the start of all our tests,
    // we include it in our beforeEach function so that it runs before each test
    cy.visit(`http://localhost:5173/yahtzeecountcheat`);
  });

  const expectedInnerText = "Visit Saskatchewan Polytechnic’s website!"
    
    it('displays the footer underneath', () => {
        cy.get('footer').should('exist')
        //Initial message is rendered
        cy.get('#message').should('have.text', expectedInnerText)

        //Arrows are rendered
        cy.get('#arrowLeft').should('exist')
        cy.get('#arrowRight').should('exist')
    })

  it("User types in a number and clicks on a category", () => {
    const INPUT_VAL = 10;
    const EXPECTED = CATEGORIES[0] + ": " + INPUT_VAL;

    cy.get("input").type(`${INPUT_VAL}`);
    cy.get("#categories > li").eq(0).click();
    cy.get("#categories > li").eq(0).should("have.text", EXPECTED);
    cy.get("#facts > p").eq(0).should("exist");
    cy.get("h3").first().should("have.text", `Round 1/13`);
    cy.get("input").should("have.value", "");
  });

  it("User types in an invalid number and clicks on a category", () => {
    const INPUT_VAL = "Hello";
    const EXPECTED = CATEGORIES[0] + ": ";

    cy.get("input").type(`${INPUT_VAL}`);
    cy.get("#categories > li").eq(0).click();
    cy.get("#categories > li").eq(0).should("have.text", EXPECTED);
    cy.get("h3").first().should("have.text", `Round 0/13`);
    cy.get("input").should("have.value", INPUT_VAL);
  });

  it("User types in a negative number and clicks on a category", () => {
    const INPUT_VAL = -12;
    const EXPECTED = CATEGORIES[0] + ": ";

    cy.get("input").type(`${INPUT_VAL}`);
    cy.get("#categories > li").eq(0).click();
    cy.get("#categories > li").eq(0).should("have.text", EXPECTED);
    cy.get("h3").first().should("have.text", `Round 0/13`);
    cy.get("input").should("have.value", INPUT_VAL);
  });

  it("User types no input and clicks on a category", () => {
    const EXPECTED = CATEGORIES[0] + ": ";

    cy.get("#categories > li").eq(0).click();
    cy.get("#categories > li").eq(0).should("have.text", EXPECTED);
    cy.get("h3").first().should("have.text", `Round 0/13`);
    cy.get("input").should("have.value", "");
  });

  it("User types in a number and clicks on an already completed category", () => {
    let inputVal = 10;
    const EXPECTED = CATEGORIES[0] + ": " + inputVal;

    cy.get("input").type(`${inputVal}`);
    cy.get("#categories > li").eq(0).click();
    cy.get("#categories > li").eq(0).should("have.text", EXPECTED);
    cy.get("h3").first().should("have.text", `Round 1/13`);
    cy.get("input").should("have.value", "");

    inputVal = 11;
    cy.get("input").type(`${inputVal}`);
    cy.get("#categories > li").eq(0).click();
    cy.get("#categories > li").eq(0).should("have.text", EXPECTED);
    cy.get("h3").first().should("have.text", `Round 1/13`);
    cy.get("input").should("have.value", inputVal);
  });

  it("Total score adds all rolled scores.", () => {
    let inputVal = 10;
    const EXPECTED = "Current Total: 21";

    cy.get("input").type(`${inputVal}`);
    cy.get("#categories > li").eq(0).click();

    inputVal = 11;
    cy.get("input").type(`${inputVal}`);
    cy.get("#categories > li").eq(1).click();
    cy.get("h3").first().should("have.text", `Round 2/13`);
    cy.get("h3").last().should("have.text", EXPECTED);
  });

  it("Game completes when all categories are filled, score is submitted", () => {
    const INPUT_VAL = 10;
    const EXPECTED_ROUNDS = "Round 13/13 - Game Complete!";
    const EXPECTED_SCORE =
      "Current Total: 130  Score cannot be submitted in cheat mode";

    for (let i = 0; i < 13; i += 1) {
      cy.get("input").type(`${INPUT_VAL}`);
      cy.get("#categories > li").eq(i).click();
    }

    cy.get("label[for='btnradio1']").click();
    cy.get("#submitAnswer").click();
    cy.wait(250);
    cy.get("#closeQuestion").click();

    cy.get("h3").first().should("have.text", EXPECTED_ROUNDS);
    cy.get("h3").last().should("have.text", EXPECTED_SCORE);
  });
});
