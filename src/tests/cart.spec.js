const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { testData } = require('../fixtures/testData');

test.describe('Cart', () => {
    let loginPage;
    let inventoryPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        await loginPage.navigate();
        await loginPage.login(testData.validUser.username, testData.validUser.password);
    });

    test('add single item updates cart badge to 1', async () => {
        await inventoryPage.addToCart(testData.products[0]);
        const count = await inventoryPage.getCartCount();
        expect(count).toBe('1');
    });

    test('add multiple items updates cart count correctly', async () => {
        await inventoryPage.addToCart(testData.products[0]);
        await inventoryPage.addToCart(testData.products[1]);
        await inventoryPage.addToCart(testData.products[2]);
        const count = await inventoryPage.getCartCount();
        expect(count).toBe('3');
    });

    test('remove item from cart page works', async ({ page }) => {
        await inventoryPage.addToCart(testData.products[0]);
        await page.locator('.shopping_cart_link').click();

        const cartItems = await cartPage.getCartItems();
        await expect(cartItems).toHaveCount(1);

        await cartPage.removeItem(testData.products[0]);
        await expect(cartItems).toHaveCount(0);
    });

    test('cart persists after navigating back to inventory', async ({ page }) => {
        await inventoryPage.addToCart(testData.products[0]);
        await page.locator('.shopping_cart_link').click();

        await cartPage.continueShopping();

        const count = await inventoryPage.getCartCount();
        expect(count).toBe('1');
    });
});
