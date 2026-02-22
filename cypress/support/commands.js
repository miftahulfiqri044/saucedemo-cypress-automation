// Custom commands for Cypress
// Custom commands for Cypress
Cypress.Commands.add('login', (username, password) => {
    cy.session([username, password], () => {
        cy.visit('/')
        cy.get('[data-test="username"]').type(username)
        cy.get('[data-test="password"]').type(password)
        cy.get('[data-test="login-button"]').click()
        cy.url().should('include', '/inventory.html')
    }, {
        cacheAcrossSpecs: true
    })
})
