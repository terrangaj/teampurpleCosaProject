/*
    Filename:    countercy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-01
    Purpose:     Test Counter Component
*/
import createDiceRender from "../../../src/components/dice-roller.js";

describe("counter component tests", () => {
  it("renders the correct default order", () => {
    //render the component by itself in the /support/component-index.html
    const defaultNums = [1, 2, 3, 4, 5];
    const dices = [];
    cy.mount(createDiceRender, dices);

    const expectedImgSrcs = defaultNums.map((c) => `/images/dice${c}.png`);

    cy.get("img", { timeout: 6000 }).should(($items) => {
      expect($items).to.have.length(5);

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
      cy.mount(createDiceRender, dices);

      cy.get("img", { timeout: 6000 }).should(($items) => {
        expect($items).to.have.length(5);
      });
      cy.mount(createDiceRender, { params: { numdice: 2 } });
      cy.get("img", { timeout: 6000 }).should(($items) => {
        expect($items).to.have.length(2);
      });

      cy.mount(createDiceRender, { params: { numdice: 8 } });
      cy.get("img", { timeout: 6000 }).should(($items) => {
        expect($items).to.have.length(8);
      });
    });
  });


  it("changes roll numbers on roll click", () => {
    let dices = [1];
    cy.mount(createDiceRender, { params: { numdice: 1, diceArray: dices } });
    cy.get("button", { timeout: 6000 }).click();
    const expectedImgSrcs = dices.map((c) => `/images/dice${c}.png`);
    console.log(dices);

    cy.get("img", { timeout: 6000 }).should(($items) => {
      expect($items).to.have.length(1);

      const actualImgSrcs = [];
      $items.each((i, img) => {
        const actualImgSrcPath = new URL(img.src).pathname;
        console.log(actualImgSrcPath);
        expect(actualImgSrcPath).to.eq(expectedImgSrcs[i]);
      });
    });
  });
});
