/*
    Filename:    register-page.cy.js
    Student:     teampurple2026
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     End To End test Register Page Component
*/

describe("login page test", () => {
  before(() => {
    cy.exec("npm run seed-db", { failOnNonZeroExit: false })
      .its("stdout")
      .should("contain", "1 file(s) copied.");
  });

  beforeEach(() => {
    cy.visit(`http://localhost:5173/register`);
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

  it("redirects to home page and logged into new account", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#email").type("newaccount2@test.ca");
    cy.get("#password").type("Testing4321");
    cy.get("#confirmPassword").type("Testing4321");
    cy.get("#avatar-elephant").click({ force: true });
    cy.get("#submit").click();

    cy.get("#crapsimage", { timeout: 6000 });
    cy.url().should("equal", "http://localhost:5173/");

    cy.get("#gamerTagLabel", { timeout: 6000 }).should(
      "have.text",
      "New Account",
    );
    cy.get("#profileButton")
      .invoke("prop", "src")
      .should("contain", "elephant");
  });

  it("displays error message with existing email", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#email").type("newaccount2@test.ca");
    cy.get("#password").type("Testing4321");
    cy.get("#confirmPassword").type("Testing4321");
    cy.get("#submit").click();

    cy.get("#registerMessage").should(
      "have.text",
      "Error: that email is already taken!",
    );
  });

  it("displays error message when password < 10 chars", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#email").type("newaccount3@test.ca");
    cy.get("#password").type("test123");
    cy.get("#confirmPassword").type("test123");
    cy.get("#submit").click();

    cy.get("#registerMessage").should(
      "have.text",
      "Password must be at least 10 characters",
    );
  });

  it("displays error message when password has no uppercase letter", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#email").type("newaccount3@test.ca");
    cy.get("#password").type("testing1234");
    cy.get("#confirmPassword").type("testing1234");
    cy.get("#submit").click();

    cy.get("#registerMessage").should(
      "have.text",
      "Password must have at least one uppercase letter",
    );
  });

  it("displays error message when password has no number", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#email").type("newaccount3@test.ca");
    cy.get("#password").type("testingOneTwo");
    cy.get("#confirmPassword").type("testingOneTwo");
    cy.get("#submit").click();

    cy.get("#registerMessage").should(
      "have.text",
      "Password must have at least one number",
    );
  });

  it("displays error message when passwords dont match", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#email").type("newaccount3@test.ca");
    cy.get("#password").type("Testing1234");
    cy.get("#confirmPassword").type("Testing4321");
    cy.get("#submit").click();

    cy.get("#registerMessage").should("have.text", "Passwords must match");
  });

  it("displays error message with no gamer tag input", () => {
    cy.get("#email").type("newaccount3@test.ca");
    cy.get("#password").type("Testing1234");
    cy.get("#confirmPassword").type("Testing1234");
    cy.get("#submit").click();

    cy.get("#registerMessage").should("have.text", "Gamertag is required");
  });

  it("displays error message with no email input", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#password").type("Testing1234");
    cy.get("#confirmPassword").type("Testing1234");
    cy.get("#submit").click();

    cy.get("#registerMessage").should("have.text", "Email is required");
  });

  it("displays error message with wrong email format", () => {
    cy.get("#gamerTag").type("New Account");
    cy.get("#email").type("newaccount3");
    cy.get("#password").type("Testing1234");
    cy.get("#confirmPassword").type("Testing4321");
    cy.get("#submit").click();

    cy.get("#registerMessage").should(
      "have.text",
      "Please enter a valid email address",
    );
  });

  it("shows password when clicking on icon", () => {
    cy.get("#password").type("Testing4321");
    cy.get("#confirmPassword").type("Testing4321");
    cy.get("#togglePassword").click();
    cy.get("#toggleConfirmPassword").click();

    cy.get("#password").invoke("prop", "type").should("include", "text");
    cy.get("#confirmPassword").invoke("prop", "type").should("include", "text");
  });
});
