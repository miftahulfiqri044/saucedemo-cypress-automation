import LoginPage from '../../support/pages/LoginPage'
import InventoryPage from '../../support/pages/InventoryPage'

describe('Fitur Inventaris - Pengurutan & Manajemen', () => {
    beforeEach(() => {
        LoginPage.visit()
        LoginPage.login(Cypress.env('username'), Cypress.env('password'))
    })

    it('harus mengurutkan produk berdasarkan nama (A-Z dan Z-A)', () => {
        InventoryPage.sortProducts('az')
        InventoryPage.inventoryItemNames.first().should('have.text', 'Sauce Labs Backpack')

        InventoryPage.sortProducts('za')
        InventoryPage.inventoryItemNames.first().should('have.text', 'Test.allTheThings() T-Shirt (Red)')
    })

    it('harus mengurutkan produk berdasarkan harga (rendah ke tinggi dan tinggi ke rendah)', () => {
        // Harga rendah ke tinggi
        InventoryPage.sortProducts('lohi')
        InventoryPage.inventoryItemPrices.first().should('contain', '$7.99')

        // Harga tinggi ke rendah
        InventoryPage.sortProducts('hilo')
        InventoryPage.inventoryItemPrices.first().should('contain', '$49.99')
    })

    it('harus menambah dan menghapus item dari halaman inventaris', () => {
        InventoryPage.addItemToCart('Sauce Labs Backpack')
        InventoryPage.shoppingCartBadge.should('have.text', '1')

        InventoryPage.addItemToCart('Sauce Labs Bike Light')
        InventoryPage.shoppingCartBadge.should('have.text', '2')

        InventoryPage.removeItemFromCart('Sauce Labs Backpack')
        InventoryPage.shoppingCartBadge.should('have.text', '1')
    })
})
