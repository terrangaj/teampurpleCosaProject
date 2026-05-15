/*
    Filename:    register-page.cy.js
    Student:     teampurple2026
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     End To End test Register Page Component
*/


describe('login page test', () => {
    beforeEach(() => {
        cy.visit(`http://localhost:5173/register`)
    })

    it('redirects to home page and logged into new account', () => {
        cy.get('#gamerTag').type('New Account')
        cy.get('#email').type('newaccount@test.ca')
        cy.get('#password').type('Testing4321')
        cy.get('#confirmPassword').type('Testing4321')
        //todo -- add more input


    })

    

})