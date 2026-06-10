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

  const expectedInnerText = "Visit Saskatchewan Polytechnic’s website!";

  it("displays the footer underneath", () => {
    cy.get("footer").should("exist");
    //Initial message is rendered
    cy.get("#message").should("have.text", expectedInnerText);

    //Arrows are rendered
    cy.get("#arrowLeft").should("exist");
    cy.get("#arrowRight").should("exist");
  });

  it("renders the edit buttons", () => {
    cy.get("#editGamertag").should("exist");
    cy.get("#editProfilePic").should("exist");
  });

  it("changes the profile picture", () => {
    cy.get("#avatarBackdrop").should("not.be.visible");
    //check current picture: Testaccount starts as Bison
    cy.get("#profilePic")
      .invoke("prop", "src")
      .should("contain", "images/bison.png");

    //checks if modal is opened
    cy.get("#editProfilePic").click();
    cy.get("#avatarBackdrop").should("be.visible");

    //change avatar to Deer
    cy.get("#deer").click();
    cy.get("#avatarEdit").click();
    cy.get("#profilePic")
      .invoke("prop", "src")
      .should("contain", "images/deer.png");

    //change avatar to Elephant
    cy.get("#editProfilePic").click();
    cy.get("#elephant").click();
    cy.get("#avatarEdit").click();
    cy.get("#profilePic")
      .invoke("prop", "src")
      .should("contain", "images/elephant.png");

    //change avatar to Monkey
    cy.get("#editProfilePic").click();
    cy.get("#monkey").click();
    cy.get("#avatarEdit").click();
    cy.get("#profilePic")
      .invoke("prop", "src")
      .should("contain", "images/monkey.png");

    //change avatar to Squirrel
    cy.get("#editProfilePic").click();
    cy.get("#squirrel").click();
    cy.get("#avatarEdit").click();
    cy.get("#profilePic")
      .invoke("prop", "src")
      .should("contain", "images/squirrel.png");

    //change avatar to Tiger
    cy.get("#editProfilePic").click();
    cy.get("#tiger").click();
    cy.get("#avatarEdit").click();
    cy.get("#profilePic")
      .invoke("prop", "src")
      .should("contain", "images/tiger.png");

    //change avatar back to Bison
    cy.get("#editProfilePic").click();
    cy.get("#bison").click();
    cy.get("#avatarEdit").click();
    cy.get("#profilePic")
      .invoke("prop", "src")
      .should("contain", "images/bison.png");
  });

  it("displays username", () => {
    //Checks if username is johnDoe
    const testUser = JSON.parse(localStorage.getItem("currentUser"));
    cy.get("h2").should("have.text", testUser.gamerTag);
  });

  it("changes the username", () => {
    cy.get("#staticBackdrop").should("not.be.visible");
    //check current picture: Testaccount starts as JohnDoe
    cy.get("#username").should("have.text", "JohnDoe");

    //checks if modal is opened
    cy.get("#editUsername").click();
    cy.get("#staticBackdrop").should("be.visible");

    //change username to an invalid one
    cy.get("#gamerTag").type("JohnDoe");
    cy.get("#editGamertag").click();
    cy.get("#validateMsg").should("have.text", "Please use a unique gamertag");
    cy.get("#closeGamertagModal").click();

    //change username to a valid (unique) one
    cy.get("#editUsername").click();
    cy.get("#gamerTag").type("{selectall}{backspace}");
    cy.get("#gamerTag").type("DoeJohn");
    cy.get("#editGamertag").click();
    cy.get("#username").should("have.text", "DoeJohn");

    //change username back to JohnDoe
    cy.get("#editUsername").click();
    cy.get("#gamerTag").type("JohnDoe");
    cy.get("#editGamertag").click();
    cy.get("#username").should("have.text", "JohnDoe");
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
