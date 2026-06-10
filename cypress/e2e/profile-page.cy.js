/*
Filename: profile-page.cy.js
Student: Carter Miller and Alex Haberstock
Course: COSA 195 (Systems Project)
Date: 2026-05-15
Purpose: End to end test profile page 
*/
describe("contact page test", () => {
  beforeEach(() => {
    //Make sure cypress can reach the page
    cy.visit(`http://localhost:5173/login`);
    cy.get("#email").type("testaccount@test.ca");
    cy.get("#password").type("Testing1234");
    cy.get("#submit").click();
    cy.get("#profileButton").click();

    //cy.visit(`http://localhost:5173/profile`);
  });

  it("displays username", () => {
    //Checks if username is johnDoe
    const testUser = JSON.parse(localStorage.getItem("currentUser"));
    cy.get("h2").should("have.text", testUser.gamerTag);
  });

  //Checks admin, email, craps and yahtzee titless
  it("displays admin , email and scores", () => {
    const testUser = JSON.parse(localStorage.getItem("currentUser"));
    cy.get("h4").as("h4s").should("have.length", 6);
    cy.get("@h4s")
      .first()
      .should(
        "have.text",
        parseInt(testUser.isAdmin) === 1 ? "Administrator Account" : "",
      );
    cy.get("@h4s").eq(1).should("have.text", testUser.email);
    cy.get("@h4s").eq(2).should("have.text", "Yahtzee Count");
    cy.get("@h4s").eq(3).should("have.text", "Craps");
    cy.get("@h4s").eq(4).should("have.text", "One Pig");
    cy.get("@h4s").last().should("have.text", "One Big Pig");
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
