const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { testData } = require('../fixtures/testData');

test.describe('Checkout', () => {
    let loginPage;
    let inventoryPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.navigate();
        await loginPage.login(testData.validUser.username, testData.validUser.password);
        await inventoryPage.addToCart(testData.products[0]);
        await page.locator('.shopping_cart_link').click();
    });

    test('complete full purchase flow end to end', async () => {
        await cartPage.checkout();
        await checkoutPage.fillDetails(
            testData.checkoutInfo.firstName,
            testData.checkoutInfo.lastName,
            testData.checkoutInfo.zip,
        );
        await checkoutPage.continue();
        await checkoutPage.finish();

        const confirmation = await checkoutPage.getConfirmationMessage();
        expect(confirmation).toContain('Thank you for your order');
    });

    test('missing first name shows error', async () => {
        await cartPage.checkout();
        await checkoutPage.fillDetails('', testData.checkoutInfo.lastName, testData.checkoutInfo.zip);
        await checkoutPage.continue();

        const error = await checkoutPage.getErrorMessage();
        expect(error).toContain('First Name is required');
    });

    test('missing last name shows error', async () => {
        await cartPage.checkout();
        await checkoutPage.fillDetails(testData.checkoutInfo.firstName, '', testData.checkoutInfo.zip);
        await checkoutPage.continue();

        const error = await checkoutPage.getErrorMessage();
        expect(error).toContain('Last Name is required');
    });

    test('missing zip shows error', async () => {
        await cartPage.checkout();
        await checkoutPage.fillDetails(
            testData.checkoutInfo.firstName,
            testData.checkoutInfo.lastName,
            '',
        );
        await checkoutPage.continue();

        const error = await checkoutPage.getErrorMessage();
        expect(error).toContain('Postal Code is required');
    });

    test('cancel from checkout returns to cart', async ({ page }) => {
        await cartPage.checkout();
        await checkoutPage.cancel();
        await expect(page).toHaveURL(/.*cart\.html/);
    });
});
