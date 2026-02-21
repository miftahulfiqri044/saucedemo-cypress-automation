import LoginPage from '../../support/pages/LoginPage'
import InventoryPage from '../../support/pages/InventoryPage'
import CartPage from '../../support/pages/CartPage'
import CheckoutPage from '../../support/pages/CheckoutPage'

describe('Alur Pembelian', () => {
    beforeEach(() => {
        LoginPage.visit()
        LoginPage.login(Cypress.env('username'), Cypress.env('password'))
    })

    it('harus menyelesaikan pembelian dengan sukses', () => {
        // Tambahkan item ke keranjang
        InventoryPage.addItemToCart('Sauce Labs Backpack')
        InventoryPage.addItemToCart('Sauce Labs Bike Light')
        InventoryPage.shoppingCartBadge.should('have.text', '2')

        // Pergi ke keranjang
        InventoryPage.goToCart()
        CartPage.cartItems.should('have.length', 2)

        // Checkout
        CartPage.checkout()
        CheckoutPage.fillInformation('John', 'Doe', '12345')

        // Ringkasan dan Selesai
        CheckoutPage.finish()

        // Verifikasi
        CheckoutPage.completeHeader.should('have.text', 'Thank you for your order!')
        cy.url().should('include', '/checkout-complete.html')
    })
})
