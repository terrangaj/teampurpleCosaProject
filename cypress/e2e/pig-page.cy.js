describe("Pig Page Tests", () => {
    beforeEach(() => {
        cy.visit('http://localhost:5173/onepig');
    });

    it("Roll button can be clicked to roll dice", () => {
        const expectedInnerText = "Roll";

        for (let i = 0; i < 5; i++) {
            try {
                cy.get("#dice1").should("have.attr", "src", "/images/dice1.png");
                cy.get("#btnRoll").should("have.text", expectedInnerText);
                cy.get("#btnRoll").click();
                cy.get("#dice1").should("not.have.attr", "src", "/images/dice1.png");
            } catch (error) {cy.visit("http://localhost:5173/onepig");} 
            break;
        }
    });

    it("Dice roll score is added to current turn", () => {
        for (let i = 0; i < 5; i++) {
            try {
                cy.get("#currScore").should("have.text", "0");
                cy.get("#btnRoll").click();
                const currScore = document.getElementById("currScore").innerText;
                cy.get("#dice1").should("have.attr", "src", `/images/dice${currScore}`)
            } catch (error) {cy.visit("http://localhost:5173/onepig");}
        }
    });

    it("Bank button can be used to bank score", () => {
        for (let i = 0; i < 5; i++) {
            try {
                cy.get("#currScore").should("have.text", "0");
                cy.get("#btnRoll").click();
                const currScore = document.getElementById("currScore").innerText;
                cy.get("#dice1").should("have.attr", "src", `/images/dice${currScore}`)
            } catch (error) {cy.visit("http://localhost:5173/onepig");}
        }
    });
})