class InventoryPage {
    constructor(page) {
        this.page         = page;
        this.productItems = page.locator('.inventory_item');
        this.sortDropdown = page.locator('.product_sort_container');
        this.cartBadge    = page.locator('.shopping_cart_badge');
    }

    async getProductCount() {
        return await this.productItems.count();
    }

    async sortBy(option) {
        await this.sortDropdown.selectOption(option);
    }

    async addToCart(productName) {
        const item = this.page.locator('.inventory_item').filter({
            has: this.page.locator('.inventory_item_name', { hasText: productName }),
        });
        await item.getByRole('button', { name: 'Add to cart' }).click();
    }

    async getCartCount() {
        return await this.cartBadge.textContent();
    }

    async navigateToProduct(productName) {
        await this.page.locator('.inventory_item_name', { hasText: productName }).click();
    }
}

module.exports = { InventoryPage };
