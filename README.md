# ShopTest Lab

A small e-commerce demo built to practise end-to-end QA automation with TypeScript and Cypress.

## Features
- Product catalogue
- Add, remove and adjust cart quantities
- Automatic line totals and order total
- Checkout validation
- Demo order confirmation (no payment processing)

## Requirements
- Node.js LTS (npm is included)
- A code editor such as Visual Studio Code

## Run locally
```bash
npm install
npm run dev
```
Open http://127.0.0.1:5173.

## Run Cypress
In a second terminal, with the Vite server still running:
```bash
npm run cy:open
```
Choose E2E Testing, then select `shop.cy.ts`.

To run tests headlessly:
```bash
npm run cy:run
```

## Project structure
```text
shoptest-lab/
├── cypress/e2e/shop.cy.ts
├── src/main.ts
├── src/style.css
├── cypress.config.ts
├── index.html
├── package.json
└── README.md
```

## Portfolio evidence to add
- Screenshots of the application and Cypress test runner
- Test scenarios and a concise test strategy
- Test results and any bugs found
- Setup instructions and known limitations

This is a demo application only. It does not collect data on a server or process real payments.
