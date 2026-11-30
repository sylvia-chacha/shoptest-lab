# ShopTest Lab — Cypress Automation

[![Cypress Tests](https://github.com/sylvia-chacha/shoptest-lab/actions/workflows/cypress.yml/badge.svg)](https://github.com/sylvia-chacha/shoptest-lab/actions/workflows/cypress.yml)

A demo e-commerce application with automated end-to-end tests built using Cypress and TypeScript. This project demonstrates UI automation, cart validation, checkout form testing, regression testing, and continuous integration.

## Project Goals

- Automate critical shopping workflows.
- Validate cart quantity and item-removal behaviour.
- Test checkout form validation and order confirmation.
- Use reusable Cypress custom commands.
- Run automated tests in GitHub Actions.

## Technology Stack

- **Testing:** Cypress
- **Language:** TypeScript
- **Development server:** Vite
- **Runtime:** Node.js
- **CI:** GitHub Actions

## Automated Test Coverage

The suite currently contains 10 tests covering:

- Shop page and product display
- Adding products to the cart
- Increasing and decreasing quantities
- Removing products when quantity reaches zero
- Checkout with valid details
- Invalid email validation
- Empty or whitespace-only customer details
- Cart behaviour and checkout workflows

The test list should be kept aligned with the actual implemented assertions.

## Regression Testing

A controlled defect was introduced in the cart quantity-decrease logic by changing subtraction to addition. The relevant tests were executed to check whether the regression was detected. The original implementation was then restored and the suite rerun.

This demonstrates how automated tests can help detect unintended changes in application behaviour.

## Run Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Start the application

```bash
npm run dev
```

Open the local URL printed by Vite.

### 3. Run Cypress interactively

In a separate terminal:

```bash
npm run cy:open
```

### 4. Run all tests headlessly

```bash
npm run cy:run
```

## Project Limitations

This is a demo application. It has no production backend, real payment processing, or production authentication. Test results apply only to the behaviours implemented and covered by the suite.

## Future Improvements

- Add accessibility testing.
- Add more boundary-value and negative tests.
- Capture and document test evidence.
- Expand API testing if a backend is introduced.
- Improve CI failure diagnostics.

## Repository

[View ShopTest Lab on GitHub](https://github.com/sylvia-chacha/shoptest-lab)