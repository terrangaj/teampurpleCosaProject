describe('Leaderboard data test', () => {
    beforeEach(() => {
        cy.visit(`http://localhost:5173/leaderboard`)
    })

    it('displays three score objects',() => {

        cy.get('#YahtzeeCountList li').should('have.length',3)

    })


    it('Checks if database values match displayed',() => {
        cy.get('#YahtzeeCountList li #gamerTag').eq(0).should('have.text',"two_pair_tommy")
    })

    it('compares the top and second place scores',() =>  {

        cy.get('#YahtzeeCountList li span:nth-of-type(2)').first()
        .invoke('text').then(parseInt)
        .then((scoreA) => {
            cy.get('#YahtzeeCountList li:nth-of-type(2) span:nth-of-type(2)')
            .invoke('text').then(parseInt)
            .then((scoreB) => {
                cy.get('#YahtzeeCountList li:nth-of-type(3) span:nth-of-type(2)')
                .invoke('text').then(parseInt)
                .then((scoreC)=> {
                    expect(scoreA, 'player A wins').to.be.lessThan(scoreB)
                    expect(scoreB,'player B wins').to.be.lessThan(scoreC)
                })
                
            })
        })
    })


    
})