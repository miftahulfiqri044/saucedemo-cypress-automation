import BasePage from './BasePage'
import Sidebar from '../components/Sidebar'

class InventoryPage extends BasePage {
    get inventoryItems() {
        return cy.get('.inventory_item')
    }

    get sortDropdown() {
        return cy.get('[data-test="product_sort_container"]')
    }

    get inventoryItemPrices() {
        return cy.get('.inventory_item_price')
    }

    get inventoryItemNames() {
        return cy.get('.inventory_item_name')
    }

    sortProducts(option) {
        this.sortDropdown.select(option)
    }

    addItemToCart(itemName) {
        cy.contains('.inventory_item', itemName).find('button').click()
    }

    removeItemFromCart(itemName) {
        cy.contains('.inventory_item', itemName).find('button').click()
    }

    // Proxy to Sidebar
    logout() {
        Sidebar.logout()
    }

    resetAppState() {
        Sidebar.resetAppState()
    }
}

export default new InventoryPage()
