describe("Pig Page Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/pigselect");
  });

  it("Can click on One Pig", () => {
    cy.get("#onePigImg").click();
    cy.url().should("equal", "http://localhost:5173/onepig");

  });
  it("Can click on One Big Pig", () => {
    cy.get("#oneBigPigImg").click();
    cy.url().should("equal", "http://localhost:5173/onebigpig");
  });
});
