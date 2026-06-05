describe('Dashboard data test', () => {

    beforeEach(()=> {
        cy.visit(`http://localhost:5173/`)
    })

    const expectedInnerText = "Visit Saskatchewan Polytechnic’s website!"

    it('displays the footer underneath', () => {
        cy.get('footer').should('exist')
        //Initial message is rendered
        cy.get('#message').should('have.text', expectedInnerText)

        //Arrows are rendered
        cy.get('#arrowLeft').should('exist')
        cy.get('#arrowRight').should('exist')
    })

    it('Displays both craps and yahtzee count',() =>{
        cy.get('#games div').should('have.length',2)
    })


    context('Craps page opens on click',() => {
        beforeEach(() => {
            cy.get('#crapsimage').click()
        })
    
        it('Takes user to craps page',() => {
            cy.url().should('eq','http://localhost:5173/craps')
        })
    
    })

    context('Yahtzee page opens on click',() => {
        beforeEach(() => {
            cy.get('#yahtzeeimage').click()
        })
    
        it('Takes user to Yahtzee page',() => {
            cy.url().should('eq','http://localhost:5173/yahtzeecountcheat')
        })
    
    })

    







})