import BasePage from './BasePage'

class CartPage extends BasePage {
    get cartItems() {
        return cy.get('.cart_item')
    }

    get checkoutButton() {
        return cy.get('[data-test="checkout"]')
    }

    get continueShoppingButton() {
        return cy.get('[data-test="continue-shopping"]')
    }

    checkout() {
        this.checkoutButton.click()
    }
}

export default new CartPage()
