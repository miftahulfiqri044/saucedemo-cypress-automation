import LoginPage from '../../support/pages/LoginPage'
import InventoryPage from '../../support/pages/InventoryPage'

describe('Pengujian Login', () => {
    beforeEach(() => {
        LoginPage.visit()
    })

    it('harus berhasil login dengan kredensial yang valid', () => {
        LoginPage.login(Cypress.env('username'), Cypress.env('password'))
        InventoryPage.validateTitle('Products')
        cy.url().should('include', '/inventory.html')
    })

    it('harus menampilkan pesan error dengan kredensial yang tidak valid', () => {
        LoginPage.login('locked_out_user', 'secret_sauce')
        LoginPage.errorMessage.should('be.visible')
        LoginPage.errorMessage.should('contain', 'Epic sadface: Sorry, this user has been locked out.')
    })
})
