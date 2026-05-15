/*
Filename: profile-page.cy.js
Student:
Course: COSA 195 (Systems Project)
Date: 2026-05-15
Purpose: End to end test profile page 
*/
describe("contact page test", () => {
  beforeEach(() => {
    //Make sure cypress can reach the page
    cy.visit(`http://localhost:5173/profile`);
  });

  it("displays username", () => {
    //Checks if username is john doe
    cy.get("h2").should("have.text", "John Doe");
  });

  it("displays admin and email", () => {
    cy.get("h4").as("h4s").should("have.length", 2);
    cy.get("@h4s").first().should("have.text", "Administrator Account");
    cy.get("@h4s").last().should("have.text", "example@gmail.com");
  });
});
