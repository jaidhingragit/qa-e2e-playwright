class CheckoutPage {
    constructor(page) {
        this.page                = page;
        this.firstNameInput      = page.locator('[data-test="firstName"]');
        this.lastNameInput       = page.locator('[data-test="lastName"]');
        this.zipInput            = page.locator('[data-test="postalCode"]');
        this.continueButton      = page.locator('[data-test="continue"]');
        this.finishButton        = page.locator('[data-test="finish"]');
        this.cancelButton        = page.locator('[data-test="cancel"]');
        this.confirmationHeader  = page.locator('.complete-header');
        this.errorMessage        = page.locator('[data-test="error"]');
    }

    async fillDetails(firstName, lastName, zip) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.zipInput.fill(zip);
    }

    async continue() {
        await this.continueButton.click();
    }

    async finish() {
        await this.finishButton.click();
    }

    async getConfirmationMessage() {
        return await this.confirmationHeader.textContent();
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

    async cancel() {
        await this.cancelButton.click();
    }
}

module.exports = { CheckoutPage };
