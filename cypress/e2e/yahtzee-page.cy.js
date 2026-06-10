

describe("Yahtzee selection test", () => {

    beforeEach(()=> {
        cy.visit(`http://localhost:5173/yahtzeecount`)
    });

    it('Displays both Basic and Cheat',() =>{
        cy.get('#games > div').should('have.length',2)
    })


    context('Yahtzee Cheat page opens on click',() => {
        beforeEach(() => {
            cy.get('#yahtzeeCheat').click()
        })
    
        it('Takes user to craps page',() => {
            cy.url().should('eq','http://localhost:5173/yahtzeecountcheat')
        })
    });

    context('Yahtzee Basic page opens on click',() => {
        beforeEach(() => {
            cy.get('#yahtzeeBasic').click()
        })
    
        it('Takes user to craps page',() => {
            cy.url().should('eq','http://localhost:5173/yahtzeecountbasic')
        })
    });

});