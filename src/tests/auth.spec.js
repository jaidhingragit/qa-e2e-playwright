const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { testData } = require('../fixtures/testData');

test.describe('Authentication', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test('valid login redirects to inventory page', async ({ page }) => {
        await loginPage.login(testData.validUser.username, testData.validUser.password);
        await expect(page).toHaveURL(/.*inventory\.html/);
        expect(await loginPage.isLoggedIn()).toBe(true);
    });

    test('locked out user sees error message', async () => {
        await loginPage.login(testData.lockedUser.username, testData.lockedUser.password);
        const error = await loginPage.getErrorMessage();
        expect(error).toContain('locked out');
    });

    test('wrong password shows error', async () => {
        await loginPage.login(testData.invalidUser.username, testData.invalidUser.password);
        const error = await loginPage.getErrorMessage();
        expect(error).toContain('do not match');
    });

    test('empty username shows error', async () => {
        await loginPage.login('', testData.validUser.password);
        const error = await loginPage.getErrorMessage();
        expect(error).toContain('Username is required');
    });

    test('empty password shows error', async () => {
        await loginPage.login(testData.validUser.username, '');
        const error = await loginPage.getErrorMessage();
        expect(error).toContain('Password is required');
    });
});
