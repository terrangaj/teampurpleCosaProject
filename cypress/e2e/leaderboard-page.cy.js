describe('Leaderboard data test', () => {
    beforeEach(() => {
        cy.visit(`http://localhost:5173/leaderboard`)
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

    it('displays three score objects for Yahtzee Count',() => {

        cy.get('#YahtzeeCountList li').should('have.length',3)

    })

    it('displays three score objects for Craps',() => {

        cy.get('#CrapsList li').should('have.length',3)

    })


    it('Checks if database values match displayed for Yahtzee count',() => {
        cy.get('#YahtzeeCountList li #gamerTag').eq(0).should('have.text',"two_pair_tommy")
    })

    it('Checks if database values match displayed for Craps count',() => {
        cy.get('#CrapsList li #gamerTag').eq(0).should('have.text',"snake_eyes_sam")
    })

    it('compares the top three placed scores for Yahtzee Count',() =>  {

        cy.get('#YahtzeeCountList li span:nth-of-type(2)').first()
        .invoke('text').then(parseInt)
        .then((scoreA) => {
            cy.get('#YahtzeeCountList li:nth-of-type(2) span:nth-of-type(2)')
            .invoke('text').then(parseInt)
            .then((scoreB) => {
                cy.get('#YahtzeeCountList li:nth-of-type(3) span:nth-of-type(2)')
                .invoke('text').then(parseInt)
                .then((scoreC)=> {
                    expect(scoreA, 'player A has the top spot').to.be.lessThan(scoreB)
                    expect(scoreB,'player B is in second place').to.be.lessThan(scoreC)
                })
                
            })
        })
    })

    it('compares the top three placed scores for Craps',() =>  {

        cy.get('#CrapsList li span:nth-of-type(2)').first()
        .invoke('text').then(parseInt)
        .then((scoreA) => {
            cy.get('#CrapsList li:nth-of-type(2) span:nth-of-type(2)')
            .invoke('text').then(parseInt)
            .then((scoreB) => {
                cy.get('#CrapsList li:nth-of-type(3) span:nth-of-type(2)')
                .invoke('text').then(parseInt)
                .then((scoreC)=> {
                    expect(scoreA, 'player A has the top spot ').to.be.greaterThan(scoreB)
                    expect(scoreB,'player B is in second place').to.be.greaterThan(scoreC)
                })
                
            })
        })
    })


    
})