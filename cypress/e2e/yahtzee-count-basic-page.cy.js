



describe("yahtzee count basic page test", () => {

    beforeEach(() => {
        // Cypress starts out with a blank slate for each test
        // so we must tell it to visit our website with the `cy.visit()` command.
        // Since we want to visit the same URL at the start of all our tests,
        // we include it in our beforeEach function so that it runs before each test
        cy.visit(`http://localhost:5173/yahtzeecountbasic`);
    });


    it("Renders global scoreboard", () => {
        cy.get("#leaderBoard").should("have.descendants", "li");
    });


    it("Renders dice roller component", () => {
        cy.get("#diceRoller").should("have.descendants", "div");
    });


    it("Renders score chart", () => {
        cy.get("#scoreChart").should("have.descendants", "h2");
        cy.get("#scoreChart").should("have.descendants", "h3");
        cy.get("#scoreChart").should("have.descendants", "ul");
    });

    it("Roll button can be clicked to roll dice", () => {

        cy.get("#dice1").should("have.attr", "src", `/images/dice1.png`);
        cy.get("#dice2").should("have.attr", "src", `/images/dice2.png`);
        cy.get("#dice3").should("have.attr", "src", `/images/dice3.png`);
        cy.get("#dice4").should("have.attr", "src", `/images/dice4.png`);
        cy.get("#dice5").should("have.attr", "src", `/images/dice5.png`);
        cy.get("#btnRoll").click();
        cy.get("#dice1").should("not.have.attr", "src", `/images/dice1.png`);
        cy.get("#dice2").should("not.have.attr", "src", `/images/dice2.png`);
        cy.get("#dice3").should("not.have.attr", "src", `/images/dice3.png`);
        cy.get("#dice4").should("not.have.attr", "src", `/images/dice4.png`);
        cy.get("#dice5").should("not.have.attr", "src", `/images/dice5.png`);

        
        
    });

    it("Roll counter is updated", () => {
        cy.get("#rolls").should("have.text", "Rolls: 0");
        cy.get("#btnRoll").click();
        cy.wait(1000);
        cy.get("#rolls").should("have.text", "Rolls: 1");
        cy.get("#btnRoll").click();
        cy.wait(1000);
        cy.get("#rolls").should("have.text", "Rolls: 2");
        cy.get("#btnRoll").click();
        cy.wait(1000);
        cy.get("#rolls").should("have.text", "Rolls: 3");
    });

    it("Adds a Score to the Scores & Charts", () => {
        cy.get("#roundCount").should("have.text", "Round 0/13");
        cy.get("#categories > li").eq(6).should("have.text", "Chance: ");
        cy.get("#totalScore").should("have.text", "Current Total: 0");

        cy.get("#btnRoll").click();
        cy.wait(2000);
        cy.get("#categories > li").eq(6).click();
        cy.wait(1000);

        cy.get("#roundCount").should("have.text", "Round 1/13");
        cy.get("#categories > li").eq(6).should("have.text", "Chance: 1");
        cy.get("#totalScore").should("have.text", "Current Total: 1");
        
    });

});