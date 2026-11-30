
declare global {
    namespace Cypress {
        interface Chainable {
        addProduct(productId: number): Chainable<void>;
        }
    }
}

Cypress.Commands.add('addProduct', (productId: number) => {
    cy.get(`[data-testid="add-${productId}"]`).click();
});

export {};
