/*
    Filename:    countercy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-01
    Purpose:     Test Counter Component
*/
import createDiceRender from "../../src/components/dice-roller.js";

describe("counter component tests", () => {
  it("renders the correct default order", () => {
    //render the component by itself in the /support/component-index.html
    const defaultNums = [1, 2];
    const dices = [];
    cy.mount(createDiceRender, dices);

    const expectedImgSrcs = defaultNums.map((c) => `/images/dice${c}.png`);

    cy.get("img", { timeout: 6000 }).should(($items) => {
      expect($items).to.have.length(2);

      const actualImgSrcs = [];
      $items.each((i, img) => {
        const actualImgSrcPath = new URL(img.src).pathname;
        console.log(actualImgSrcPath);
        expect(actualImgSrcPath).to.eq(expectedImgSrcs[i]);
      });
    });
  });

  describe("counter component tests", () => {
    it("renders the correct amount of die", () => {
      const dices = [];
      cy.mount(createDiceRender, dices, false);

      cy.get("img", { timeout: 6000 }).should(($items) => {
        expect($items).to.have.length(2);
      });
      cy.mount(createDiceRender, { params: { diceArray: [1,2] } });
      cy.get("img", { timeout: 6000 }).should(($items) => {
        expect($items).to.have.length(2);
      });

      cy.mount(createDiceRender, { params: { diceArray: [1,2,3,4,5,6,7,8] } });
      cy.get("img", { timeout: 6000 }).should(($items) => {
        expect($items).to.have.length(8);
      });
    });
  });
});

describe("counter component tests", ()=>{
  it("lets dice lock after 1st roll", ()=>{
    cy.mount(createDiceRender, {params: {
      diceArray: [0,0],
      rolls:0,
      lockable: true,
      doneRoll: ()=>{}
    }});

    cy.get(".dice").first().click();
    cy.get(".dice").first().should("not.have.class", "locked");

    cy.get(".rollButton").click();
    cy.wait(550);

    cy.get(".dice").first().click();
    cy.get(".dice").first().should("have.class", "locked");
  });
});

describe("counter component tests", ()=>{
  it("will not let locked dice be rolled", ()=>{
    cy.mount(createDiceRender, {params: {
      diceArray: [0,0],
      rolls:0,
      lockable: true,
      doneRoll: ()=>{}
    }});

    cy.get(".dice").first().click();
    cy.get(".dice").first().should("not.have.class", "locked");

    cy.get(".rollButton").click();
    cy.wait(550);

    cy.get(".dice").first().click();
    cy.get(".dice").first().should("have.class", "locked");
    let img = cy.get(".dice").first();
    let expectedsrc = img.src;

    cy.get(".rollButton").click();
    cy.wait(550);

    img = cy.get(".dice").first();
    let realsrc = img.src;

    expect(realsrc).to.eq(expectedsrc);
  });
});
