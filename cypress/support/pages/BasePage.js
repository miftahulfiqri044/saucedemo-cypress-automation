class BasePage {
    get title() {
        return cy.get('.title')
    }

    get shoppingCartLink() {
        return cy.get('.shopping_cart_link')
    }

    get shoppingCartBadge() {
        return cy.get('.shopping_cart_badge')
    }

    goToCart() {
        this.shoppingCartLink.click()
    }

    validateTitle(expectedTitle) {
        this.title.should('have.text', expectedTitle)
    }
}

export default BasePage
