describe("Pig Page Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/onebigpig");
  });

  it("Roll button can be clicked to roll dice", () => {
    const expectedInnerText = "Roll";
    cy.get("#dice1").should("have.attr", "src", "/images/dice1.png");
    cy.get("#dice2").should("have.attr", "src", "/images/dice2.png");
    cy.get("#btnRoll").should("have.text", expectedInnerText);
    cy.get("#btnRoll").click();
    cy.get("#dice1").should("not.have.attr", "src", "/images/dice1.png");
    cy.get("#dice2").should("not.have.attr", "src", "/images/dice1.png");
    cy.get("#rollDisp").should("have.text", "Rolls: 1");
  });

  it("Bank button can be used to bank score", () => {
    cy.get("#currScore").should("have.text", "0");
    cy.get("#btnBank").should("be.disabled");
    cy.get("#btnRoll").click();
    cy.get("#btnBank").should("not.be.disabled");
    cy.get("#btnBank").click();
    cy.get("#currScore").should("have.text", "0");
    cy.get("#btnBank").should("be.disabled");
    cy.get("#bankDisp").should("have.text", "Banks: 1");
  });

});