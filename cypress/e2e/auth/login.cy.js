import LoginPage from '../../support/pages/LoginPage'
import InventoryPage from '../../support/pages/InventoryPage'

describe('Pengujian Login', () => {
    let userData

    beforeEach(() => {
        cy.fixture('userData').then((data) => {
            userData = data
        })
    })

    it('harus berhasil login dengan kredensial yang valid', () => {
        cy.login(userData.validUser.username, userData.validUser.password)
        LoginPage.visit() // Session will restore cookies, visit will go directly to inventory or login depending on app state. 
        // Note: With cy.session, we often don't need LoginPage.visit() if cy.login already handles it, 
        // but for compatibility with POM, we might visit the target page.
        InventoryPage.validateTitle(userData.pageTitles.inventory)
        cy.url().should('include', '/inventory.html')
    })

    it('harus menampilkan pesan error dengan kredensial yang tidak valid', () => {
        LoginPage.visit()
        LoginPage.login(userData.invalidUser.username, userData.invalidUser.password)
        LoginPage.errorMessage.should('be.visible')
        LoginPage.errorMessage.should('contain', userData.errorMessages.lockedOut)
    })
})
