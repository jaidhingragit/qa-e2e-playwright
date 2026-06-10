const testData = {
    validUser: {
        username: 'standard_user',
        password: 'secret_sauce',
    },
    lockedUser: {
        username: 'locked_out_user',
        password: 'secret_sauce',
    },
    invalidUser: {
        username: 'invalid_user',
        password: 'wrong_password',
    },
    products: [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
    ],
    checkoutInfo: {
        firstName: 'John',
        lastName: 'Doe',
        zip: '12345',
    },
};

module.exports = { testData };
