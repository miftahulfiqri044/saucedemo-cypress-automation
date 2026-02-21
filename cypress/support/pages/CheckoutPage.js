import BasePage from './BasePage'

class CheckoutPage extends BasePage {
    get firstNameInput() {
        return cy.get('[data-test="firstName"]')
    }

    get lastNameInput() {
        return cy.get('[data-test="lastName"]')
    }

    get postalCodeInput() {
        return cy.get('[data-test="postalCode"]')
    }

    get continueButton() {
        return cy.get('[data-test="continue"]')
    }

    get finishButton() {
        return cy.get('[data-test="finish"]')
    }

    get completeHeader() {
        return cy.get('.complete-header')
    }

    fillInformation(firstName, lastName, postalCode) {
        this.firstNameInput.type(firstName)
        this.lastNameInput.type(lastName)
        this.postalCodeInput.type(postalCode)
        this.continueButton.click()
    }

    finish() {
        this.finishButton.click()
    }
}

export default new CheckoutPage()
