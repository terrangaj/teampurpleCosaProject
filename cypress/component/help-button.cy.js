/*
    Filename:    help-button.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-06-08
    Purpose:     Component test
*/
import renderHelpButton from "../../src/components/help-button.js";

describe("counter component tests", ()=>{
    it("Slide in can open and close", ()=>{

        const helpParams = {
      helpHTML: `1. Craps is played in rounds. </br>
                </br>
                2. Each round is separated into two phases. </br>
                </br>
                3. The first phase is the come-out. in this phase you will roll 2 dice. If you roll a 2,3 or 12 you have ‘craps’ which automatically loses you the round. if a 7 or 11 is rolled this is called a ‘natural’ which results in winning the round. </br>
                </br>
                4. Any other roll in the first phase will establish your ‘points’ meaning that the rolled number is the amount of points you now have. </br>
                </br>
                5. The second phase will now start. During this phase the shooter will keep rolling their dice until they roll the same number as the point value then you win the round. (ex: If you rolled a 5 in the first phase your points is 5. if you roll another 5 in the second phase you win). </br>
                </br>
                6. If the shooter rolls a 7 during the second phase they will lose the round and will not be able to re roll for that round. </br>` };
        cy.mount(renderHelpButton);
        

        cy.get(".offcanvas").should("not.be.visible");
        cy.get("#helpButton").click();
        cy.get("#offcanvasRight", {timeout: 6000}).should("have.class", "show");
        cy.get("#closeHelp").click();
        cy.get("#offcanvasRight", {timeout: 6000}).should("not.have.class", "show");
    });
});

