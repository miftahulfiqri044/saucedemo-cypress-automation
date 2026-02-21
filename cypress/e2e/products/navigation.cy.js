import LoginPage from '../../support/pages/LoginPage'
import InventoryPage from '../../support/pages/InventoryPage'

describe('Tes Navigasi & Komponen', () => {
    beforeEach(() => {
        LoginPage.visit()
        LoginPage.login(Cypress.env('username'), Cypress.env('password'))
    })

    it('harus berhasil logout dari sidebar', () => {
        InventoryPage.logout()
        cy.url().should('eq', Cypress.config().baseUrl)
        LoginPage.loginButton.should('be.visible')
    })

    it('harus mereset status aplikasi dari sidebar', () => {
        InventoryPage.addItemToCart('Sauce Labs Backpack')
        InventoryPage.shoppingCartBadge.should('have.text', '1')

        InventoryPage.resetAppState()
        InventoryPage.shoppingCartBadge.should('not.exist')
    })
})
