class Sidebar {
    get menuButton() {
        return cy.get('#react-burger-menu-btn')
    }

    get logoutLink() {
        return cy.get('#logout_sidebar_link')
    }

    get resetLink() {
        return cy.get('#reset_sidebar_link')
    }

    get allItemsLink() {
        return cy.get('#inventory_sidebar_link')
    }

    open() {
        this.menuButton.click()
    }

    logout() {
        this.open()
        this.logoutLink.click()
    }

    resetAppState() {
        this.open()
        this.resetLink.click()
    }
}

export default new Sidebar()
