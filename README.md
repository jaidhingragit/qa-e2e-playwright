# QA E2E Playwright Testing

[![Playwright Tests](https://img.shields.io/github/actions/workflow/status/jai-qa/qa-e2e-playwright/playwright-tests.yml?branch=main&style=flat-square&label=Playwright%20Tests)](https://github.com/jai-qa/qa-e2e-playwright/actions/workflows/playwright-tests.yml)

End-to-end test suite for [Saucedemo](https://www.saucedemo.com) built with Playwright and JavaScript. Implements the Page Object Model pattern across four test suites covering authentication, inventory sorting, cart management, and the full purchase checkout flow. Tests run across Chromium, Firefox, and WebKit in CI via GitHub Actions.

---

## Install & Run

```bash
# Install dependencies and browsers (first time only)
npm install
npx playwright install --with-deps

# Run all tests across all three browsers
npm test

# Run in headed mode (visible browser)
npm run test:headed

# Single browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Open the HTML report after a run
npm run report
```

---

## Test Coverage

| Suite | Test Cases | Count |
|---|---|---|
| auth.spec.js | valid login, locked user error, wrong password error, empty username error, empty password error | 5 |
| inventory.spec.js | product count, sort A–Z, sort Z–A, sort price low→high, sort price high→low, product detail click | 6 |
| cart.spec.js | add single item, add multiple items, remove from cart, cart persists after nav | 4 |
| checkout.spec.js | complete purchase flow, missing first name, missing last name, missing zip, cancel to cart | 5 |
| **Total** | | **20** |

---

## Page Object Diagram

```
              ┌──────────────────────────────────────────┐
              │               Test Suites                │
              └────┬──────────┬──────────────┬───────────┘
                   │          │              │
         auth.spec │  inventory.spec   cart.spec  checkout.spec
                   │          │              │
         ┌─────────▼──┐  ┌────▼───────┐  ┌──▼────────────────┐
         │ LoginPage  │  │InventoryP. │  │   CartPage        │
         │            │  │            │  │                   │
         │ navigate() │  │getProduct  │  │ getCartItems()    │
         │ login()    │  │  Count()   │  │ removeItem()      │
         │ getError   │  │ sortBy()   │  │ checkout()        │
         │  Message() │  │ addToCart()│  │ continueShopping()│
         │ isLoggedIn │  │getCartCount│  └───────────────────┘
         └────────────┘  │ navigateTo │
                         │  Product() │  ┌───────────────────┐
                         └────────────┘  │  CheckoutPage     │
                                         │                   │
                                         │ fillDetails()     │
                                         │ continue()        │
                                         │ finish()          │
                                         │ getConfirmation   │
                                         │  Message()        │
                                         │ getErrorMessage() │
                                         │ cancel()          │
                                         └───────────────────┘
```

---

## Folder Structure

```
04-qa-playwright-e2e/
├── src/
│   ├── fixtures/
│   │   └── testData.js            # Users, products, checkout data
│   ├── pages/
│   │   ├── LoginPage.js           # POM — /
│   │   ├── InventoryPage.js       # POM — /inventory.html
│   │   ├── CartPage.js            # POM — /cart.html
│   │   └── CheckoutPage.js        # POM — /checkout-step-one/two.html
│   └── tests/
│       ├── auth.spec.js           # 5 authentication tests
│       ├── inventory.spec.js      # 6 inventory and sort tests
│       ├── cart.spec.js           # 4 cart management tests
│       └── checkout.spec.js       # 5 purchase flow tests
├── .github/
│   └── workflows/
│       └── playwright-tests.yml   # CI — runs on push and pull_request
├── package.json
├── playwright.config.js           # baseURL, 3 projects, screenshot, video, 30s timeout
└── README.md
```
