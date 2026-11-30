describe('ShopTest Lab storefront', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('shows the product catalogue and an empty cart', () => {
    cy.get('[data-testid="product-1"]').should('be.visible');
    cy.get('[data-testid="product-4"]').should('be.visible');
    cy.get('[data-testid="cart-count"]').should('have.text', '0');
    cy.get('[data-testid="empty-cart"]').should('be.visible');
  });

  it('adds products and calculates the order total', () => {
    cy.addProduct(1);
    cy.get('[data-testid="cart-count"]').should('have.text', '1');
    cy.get('[data-testid="order-total"]').should('contain', '59.99');

    cy.addProduct(1);
    cy.get('[data-testid="quantity-1"]').should('have.text', '2');
    cy.get('[data-testid="order-total"]').should('contain', '119.98');
  });

  it('removes a product from the cart', () => {
    cy.addProduct(2);
    cy.get('[data-testid="cart-item-2"]').within(() => {
      cy.contains('Remove').click();
    });
    cy.get('[data-testid="empty-cart"]').should('be.visible');
    cy.get('[data-testid="cart-count"]').should('have.text', '0');
  });

  it('prevents checkout when the cart is empty', () => {
    cy.get('[data-testid="checkout-button"]').should('not.exist');
    cy.get('[data-testid="empty-cart"]').should('be.visible');
  });

  it('shows validation feedback for invalid checkout details', () => {
    cy.addProduct(3);
    cy.get('[data-testid="checkout-button"]').click();
    cy.get('#checkout').should('be.visible');
    cy.get('[data-testid="place-order"]').click();
    cy.get('[data-testid="form-error"]').should('contain', 'Enter your name');
    cy.get('[data-testid="confirmation"]').should('not.be.visible');
  });

  it('completes a valid demo order', () => {
    cy.addProduct(4);
    cy.get('[data-testid="checkout-button"]').click();
    cy.get('[data-testid="customer-name"]').type('Alex Example');
    cy.get('[data-testid="customer-email"]').type('alex@example.com');
    cy.get('[data-testid="customer-address"]').type('12 Demo Street');
    cy.get('[data-testid="place-order"]').click();
    cy.get('[data-testid="confirmation"]').should('be.visible');
    cy.contains('No payment was taken').should('be.visible');
  });

  it('updates the line total when increasing and decreasing quantity', () => {
    cy.addProduct(1);

    cy.get('[data-increase="1"]').click();
    cy.get('[data-testid="quantity-1"]').should('have.text', '2');
    cy.get('[data-testid="line-total-1"]').should('contain', '119.98');
    cy.get('[data-testid="order-total"]').should('contain', '119.98');

    cy.get('[data-decrease="1"]').click();
    cy.get('[data-testid="quantity-1"]').should('have.text', '1');
    cy.get('[data-testid="line-total-1"]').should('contain', '59.99');
    cy.get('[data-testid="order-total"]').should('contain', '59.99');
  });

  it('removes the item when its quantity decreases to zero', () => {
    cy.addProduct(1);
    cy.get('[data-decrease="1"]').click();

    cy.get('[data-testid="cart-item-1"]').should('not.exist');
    cy.get('[data-testid="empty-cart"]').should('be.visible');
    cy.get('[data-testid="cart-count"]').should('have.text', '0');
  });

  it('rejects an invalid email address at checkout', () => {
    cy.addProduct(3);
    cy.get('[data-testid="checkout-button"]').click();

    cy.get('[data-testid="customer-name"]').type('Alex Example');
    cy.get('[data-testid="customer-email"]').type('not-an-email');
    cy.get('[data-testid="customer-address"]').type('12 Demo Street');
    cy.get('[data-testid="place-order"]').click();

    cy.get('[data-testid="form-error"]')
      .should('contain', 'valid email address');
    cy.get('[data-testid="confirmation"]').should('not.be.visible');
  });

  it('rejects whitespace-only customer details', () => {
    cy.addProduct(3);
    cy.get('[data-testid="checkout-button"]').click();

    cy.get('[data-testid="customer-name"]').type('   ');
    cy.get('[data-testid="customer-email"]').type('alex@example.com');
    cy.get('[data-testid="customer-address"]').type('   ');
    cy.get('[data-testid="place-order"]').click();

    cy.get('[data-testid="form-error"]').should('contain', 'Enter your name');
    cy.get('[data-testid="confirmation"]').should('not.be.visible');
  });
});