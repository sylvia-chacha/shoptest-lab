# ShopTest Lab — Test Strategy

## 1. Project Overview

ShopTest Lab is a demo e-commerce application built to demonstrate practical quality assurance skills. The application supports product browsing, cart management, checkout form validation, and demo order confirmation.

No real payments are processed.

## 2. Testing Objectives

- Verify that core shopping workflows behave as expected.
- Validate cart quantity and item-removal behaviour.
- Check checkout form validation.
- Confirm successful checkout displays an order confirmation.
- Detect regressions through automated end-to-end tests.

## 3. Scope of Testing

### In scope
- Product display
- Adding products to the cart
- Increasing and decreasing quantities
- Removing products when quantities reach zero
- Checkout form validation
- Successful demo checkout
- Order confirmation

### Out of scope
- Real payment processing
- Backend API testing
- Authentication and user accounts
- Production performance and security testing

## 4. Test Approach

Cypress is used for end-to-end browser testing. Tests simulate user interactions and verify visible application behaviour.

Reusable custom commands reduce repeated test setup and improve maintainability.

## 5. Test Scenarios

| ID | Scenario | Expected Result |
|---|---|---|
| TC-01 | Load the shop | Products are displayed |
| TC-02 | Add a product | Product appears in the cart |
| TC-03 | Increase quantity | Quantity increases |
| TC-04 | Decrease quantity | Quantity decreases |
| TC-05 | Decrease quantity to zero | Item is removed |
| TC-06 | Submit valid checkout details | Order confirmation appears |
| TC-07 | Submit invalid email | Checkout is rejected |
| TC-08 | Submit blank customer details | Validation prevents checkout |
| TC-09 | Add multiple products | Cart reflects the selected items |
| TC-10 | Verify cart totals | Total reflects cart contents |

*Note: Adjust the scenarios to match the tests actually implemented in your project.*

## 6. Tools and Technologies

- Cypress
- TypeScript
- Vite
- Node.js
- Git and GitHub

## 7. Entry and Exit Criteria

### Entry criteria
- The application starts successfully.
- Dependencies are installed.
- The test environment is available.

### Exit criteria
- All implemented automated tests pass.
- Failed tests are investigated.
- Known limitations are documented.

## 8. Risks and Limitations

This is a demo application with no production backend or real payment integration. Passing end-to-end tests demonstrates the tested behaviours only; it does not establish that the application is production-ready.

## 9. Execution

Run the automated test suite using:

```bash
npm.cmd run cy:run
```

## 10. Future Improvements

- Add accessibility checks.
- Add API testing when a backend is available.
- Add CI execution with GitHub Actions.
- Capture screenshots and videos for failed tests.
- Add boundary-value and additional negative test cases.