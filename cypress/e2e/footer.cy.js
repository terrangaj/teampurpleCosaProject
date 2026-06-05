/**
 * TODO: Check in every page if the footer is present
 * TODO: Check how many messages: check length
 * TODO: Check the arrow functionality: check if the message is different from the last
 * TODO: Check the automatic cycle functionality: wait 10 sec and check if the message is different from the last
 * 
 * Filename:    register-page.cy.js
 * Student:     teampurple2026
 * Course:      COSA 195 (Systems Project)
 * Date:        2026-05-15
 * Purpose:     End To End test Register Page Component
 */

describe('footer test', () => {
    beforeEach( () => {
        cy.visit(`http://localhost:5173/`)
        cy.clearLocalStorage()

    })

    it('displays in every page', () => {
        
        cy.visit('http://localhost:5173/craps')
        cy.get('footer').should('exist')

        cy.visit('http://localhost:5173/leaderboard')
        cy.get('footer').should('exist')

        cy.visit('http://localhost:5173/profile')
        cy.get('footer').should('exist')

        cy.visit('http://localhost:5173/login')
        cy.get('footer').should('exist')

        cy.visit('http://localhost:5173/register')
        cy.get('footer').should('exist')

        cy.visit('http://localhost:5173/yahtzeecountcheat')
        cy.get('footer').should('exist')
    })
})