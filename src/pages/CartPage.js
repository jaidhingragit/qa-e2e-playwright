class CartPage {
    constructor(page) {
        this.page                   = page;
        this.cartItems              = page.locator('.cart_item');
        this.checkoutButton         = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    }

    async getCartItems() {
        return this.cartItems;
    }

    async removeItem(productName) {
        const item = this.page.locator('.cart_item').filter({
            has: this.page.locator('.inventory_item_name', { hasText: productName }),
        });
        await item.getByRole('button', { name: 'Remove' }).click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

module.exports = { CartPage };
