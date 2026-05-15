/*
Filename: profile-page.cy.js
Student: Carter Miller and Alex Haberstock
Course: COSA 195 (Systems Project)
Date: 2026-05-15
Purpose: End to end test profile page 
*/
describe("contact page test", () => {
  const testUser = JSON.parse(localStorage.getItem("currentUser"));

  beforeEach(() => {
    //Make sure cypress can reach the page
    cy.visit(`http://localhost:5173/profile`);
  });

  it("displays username", () => {
    //Checks if username is john doe
    cy.get("h2").should("have.text", testUser.gamerTag);
  });

  //Checks admin, email, craps and yahtzee titless
  it("displays admin , email and scores", () => {
    cy.get("h4").as("h4s").should("have.length", 4);
    cy.get("@h4s")
      .first()
      .should(
        "have.text",
        parseInt(testUser.isAdmin) === 1 ? "Administrator Account" : "",
      );
    cy.get("@h4s").eq(1).should("have.text", testUser.email);
    cy.get("@h4s").eq(2).should("have.text", "Yahtzee Count Scores");
    cy.get("@h4s").last().should("have.text", "Craps Scores");
  });

  //Makes sure theres profile image
  it("has profile image", () => {
    cy.get("img").should("exist");
  });

  //Checks to see if scoreboard is rendered
  it("has scoreboard", () => {
    cy.get("#score_board").should("have.descendants", "div");
  });

  //Test the logout button functionality
  it("test logout button", () => {
    cy.get("button#btnLogout")
      .click()
      .should(() => {
        expect(localStorage.getItem("currentUser")).to.be.null;
      });
  });
});
