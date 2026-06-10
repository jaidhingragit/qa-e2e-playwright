const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { testData } = require('../fixtures/testData');

test.describe('Inventory', () => {
    let loginPage;
    let inventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        await loginPage.navigate();
        await loginPage.login(testData.validUser.username, testData.validUser.password);
    });

    test('inventory page shows 6 products', async () => {
        const count = await inventoryPage.getProductCount();
        expect(count).toBe(6);
    });

    test('sort by name A to Z works', async ({ page }) => {
        await inventoryPage.sortBy('az');
        const first = await page.locator('.inventory_item_name').first().textContent();
        expect(first).toBe('Sauce Labs Backpack');
    });

    test('sort by name Z to A works', async ({ page }) => {
        await inventoryPage.sortBy('za');
        const first = await page.locator('.inventory_item_name').first().textContent();
        expect(first).toBe('Test.allTheThings() T-Shirt (Red)');
    });

    test('sort by price low to high works', async ({ page }) => {
        await inventoryPage.sortBy('lohi');
        const firstPrice = await page.locator('.inventory_item_price').first().textContent();
        expect(firstPrice).toBe('$7.99');
    });

    test('sort by price high to low works', async ({ page }) => {
        await inventoryPage.sortBy('hilo');
        const firstPrice = await page.locator('.inventory_item_price').first().textContent();
        expect(firstPrice).toBe('$49.99');
    });

    test('clicking product opens detail page', async ({ page }) => {
        await inventoryPage.navigateToProduct(testData.products[0]);
        await expect(page).toHaveURL(/.*inventory-item\.html/);
    });
});
