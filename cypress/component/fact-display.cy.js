/*
    Filename:    fact-display.cy.js
    Student:     Damien Mula, Carter Miller
    Course:      COSA 195 (Systems Project)
    Date:        2026-06-05
    Purpose:     Test the fact display component
*/
import renderFactDisplay from "../../src/components/fact-display";


describe("Defualt Fact display compenent tests", () =>{
    it("renders the default fact", () =>{
        cy.mount(renderFactDisplay);
        cy.get("p").should("have.text", "This is an average lengthed question");
        })
    })

