/*
    Filename:    login-page.cy.js
    Student:     teampurple2026
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     End To End test Login Page Component
*/


describe('login page test', () => {
    beforeEach(() => {
        cy.visit(`http://localhost:5173/login`)
    })

    let expectedInnerText = "Visit Saskatchewan Polytechnic’s website!"
    
    it('displays the footer underneath', () => {
        cy.get('footer').should('exist')
        //Initial message is rendered
        cy.get('#message').should('have.text', expectedInnerText)

        //Arrows are rendered
        cy.get('#arrowLeft').should('exist')
        cy.get('#arrowRight').should('exist')
    })

    it('redirects to dashboard with valid creds', () => {
        cy.get('#email').type('testaccount@test.ca')
        cy.get('#password').type('Testing1234')
        cy.get('#submit').click()

        cy.url().should('include', 'http://localhost:5173')
    })

    it('displays error message with invalid creds', () => {
        cy.get('#email').type('noaccount@test.ca')
        cy.get('#password').type('Testing1234')
        cy.get('#submit').click()

        const expectedInnerText = `Error: Incorrect email and password`

        cy.get('#login-message').should('have.text', expectedInnerText);
    })


    it('displays error message with no email input', () => {
        cy.get('#email').type('noaccount@test.ca')
        cy.get('#submit').click()

        const expectedInnerText = `Error: Incorrect email and password`

        cy.get('#login-message').should('have.text', expectedInnerText);
    })

    it('displays error message with no password input', () => {
        cy.get('#password').type('Testing1234')
        cy.get('#submit').click()

        const expectedInnerText = `Error: Incorrect email and password`

        cy.get('#login-message').should('have.text', expectedInnerText);
    })

    it('triggers HTML validation message with wrong email format', () => {
        cy.get('#email').type('noaccount')
        cy.get('#password').type('Testing1234')
        cy.get('#submit').click()

        const expectedInnerText = `Please include an '@' in the email address.`
    
        cy.get('#email').invoke('prop', 'validationMessage').should('contain', expectedInnerText)
    })

    it('displays error message with no input', () => {
        cy.get('#submit').click()

        const expectedInnerText = `Error: Incorrect email and password`

        cy.get('#login-message').should('have.text', expectedInnerText);
    })

    it('displays error message with wrong password', () => {
        cy.get('#email').type('testaccount@test.ca')
        cy.get('#password').type('Testing4321')
        cy.get('#submit').click()

        const expectedInnerText = `Error: Incorrect email and password`

        cy.get('#login-message').should('have.text', expectedInnerText);
    })

    it('shows password when clicking on icon', () => {
        cy.get('#password').type('Testing4321')
        cy.get('#togglePassword').click()

        cy.get('#password').invoke('prop', 'type').should('include', 'text')
    })

    it('redirects to register page when clicking register link', () => {
        cy.get('#registerLink').click()

        cy.url().should('include', '/register') 
    })
    

})