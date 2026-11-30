import './style.css';

type Product = { id: number; name: string; description: string; price: number; emoji: string };
type CartItem = { product: Product; quantity: number };

const products: Product[] = [
  { id: 1, name: 'Studio Headphones', description: 'Comfortable over-ear headphones for work and travel.', price: 59.99, emoji: '🎧' },
  { id: 2, name: 'Everyday Backpack', description: 'A practical bag with space for your daily essentials.', price: 42.50, emoji: '🎒' },
  { id: 3, name: 'Desk Lamp', description: 'Warm, adjustable lighting for your workspace.', price: 24.00, emoji: '💡' },
  { id: 4, name: 'Travel Bottle', description: 'Reusable stainless-steel bottle.', price: 16.75, emoji: '🧴' }
];

const cart = new Map<number, number>();
const app = document.querySelector<HTMLDivElement>('#app')!;

const money = (amount: number) => new Intl.NumberFormat('en-DE', {
  style: 'currency', currency: 'EUR'
}).format(amount);

function cartItems(): CartItem[] {
  return [...cart.entries()].map(([id, quantity]) => ({
    product: products.find(p => p.id === id)!, quantity
  }));
}

function total(): number {
  return cartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

function render(): void {
  const items = cartItems();
  app.innerHTML = `
    <header class="topbar">
      <a class="brand" href="#" aria-label="ShopTest Lab home">ShopTest<span>Lab</span></a>
      <a class="cart-link" href="#cart" aria-label="Shopping cart">
        Cart <span class="cart-count" data-testid="cart-count">${items.reduce((s, i) => s + i.quantity, 0)}</span>
      </a>
    </header>
    <main>
      <section class="hero">
        <p class="eyebrow">A DEMO STORE FOR QA PRACTICE</p>
        <h1>Good tools. Better work.</h1>
        <p>Explore the store, add products to your cart, and complete a demo checkout.</p>
      </section>
      <section aria-labelledby="products-heading">
        <div class="section-heading">
          <div><p class="eyebrow">THE COLLECTION</p><h2 id="products-heading">Featured products</h2></div>
          <span class="muted">${products.length} items</span>
        </div>
        <div class="product-grid">
          ${products.map(p => `
            <article class="product-card" data-testid="product-${p.id}">
              <div class="product-art" aria-hidden="true">${p.emoji}</div>
              <div class="product-info">
                <h3>${p.name}</h3>
                <p>${p.description}</p>
                <div class="product-bottom">
                  <strong data-testid="price-${p.id}">${money(p.price)}</strong>
                  <button class="button small" data-add="${p.id}" data-testid="add-${p.id}">Add to cart</button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
      <section class="cart-section" id="cart" aria-labelledby="cart-heading">
        <div class="section-heading"><div><p class="eyebrow">YOUR SELECTION</p><h2 id="cart-heading">Shopping cart</h2></div></div>
        <div class="cart-panel">
          ${items.length ? `
            <div class="cart-items">
              ${items.map(({ product, quantity }) => `
                <div class="cart-row" data-testid="cart-item-${product.id}">
                  <div class="cart-product"><span class="cart-emoji">${product.emoji}</span><div><strong>${product.name}</strong><p>${money(product.price)} each</p></div></div>
                  <div class="quantity-control">
                    <button class="quantity-button" data-decrease="${product.id}" aria-label="Decrease ${product.name} quantity">−</button>
                    <span data-testid="quantity-${product.id}">${quantity}</span>
                    <button class="quantity-button" data-increase="${product.id}" aria-label="Increase ${product.name} quantity">+</button>
                  </div>
                  <strong data-testid="line-total-${product.id}">${money(product.price * quantity)}</strong>
                  <button class="remove-button" data-remove="${product.id}" aria-label="Remove ${product.name}">Remove</button>
                </div>
              `).join('')}
            </div>
            <div class="cart-summary">
              <span>Order total</span><strong data-testid="order-total">${money(total())}</strong>
            </div>
            <button class="button checkout-button" data-testid="checkout-button">Continue to checkout</button>
          ` : `<div class="empty-cart" data-testid="empty-cart"><span>🛒</span><h3>Your cart is empty</h3><p>Add a product above to get started.</p></div>`}
        </div>
      </section>
      <section id="checkout" class="checkout-section" aria-labelledby="checkout-heading" hidden>
        <p class="eyebrow">ALMOST THERE</p><h2 id="checkout-heading">Checkout</h2>
        <form id="checkout-form" class="checkout-form" novalidate>
          <label for="customer-name">Full name</label>
          <input id="customer-name" name="name" autocomplete="name" data-testid="customer-name" />
          <label for="customer-email">Email address</label>
          <input id="customer-email" name="email" type="email" autocomplete="email" data-testid="customer-email" />
          <label for="customer-address">Delivery address</label>
          <input id="customer-address" name="address" autocomplete="street-address" data-testid="customer-address" />
          <p class="form-error" data-testid="form-error" role="alert"></p>
          <button class="button checkout-button" type="submit" data-testid="place-order">Place demo order</button>
        </form>
      </section>
      <section id="confirmation" class="confirmation" hidden aria-live="polite" data-testid="confirmation">
        <div class="confirmation-icon">✓</div><p class="eyebrow">ORDER COMPLETE</p>
        <h2>Thanks for your demo order!</h2>
        <p>Your order has been recorded in this demo session. No payment was taken.</p>
        <button class="button" data-testid="continue-shopping">Continue shopping</button>
      </section>
    </main>
    <footer><span>ShopTest Lab</span><span>Demo only · No real payments</span></footer>
  `;
}

app.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const add = target.closest<HTMLElement>('[data-add]');
  const increase = target.closest<HTMLElement>('[data-increase]');
  const decrease = target.closest<HTMLElement>('[data-decrease]');
  const remove = target.closest<HTMLElement>('[data-remove]');

  if (add) {
    const id = Number(add.dataset.add);
    cart.set(id, (cart.get(id) ?? 0) + 1);
    render();
  } else if (increase) {
    const id = Number(increase.dataset.increase);
    cart.set(id, (cart.get(id) ?? 0) + 1);
    render();
  } else if (decrease) {
    const id = Number(decrease.dataset.decrease);
    const next = (cart.get(id) ?? 0) - 1;
    if (next <= 0) cart.delete(id); else cart.set(id, next);
    render();
  } else if (remove) {
    cart.delete(Number(remove.dataset.remove));
    render();
  } else if (target.closest('[data-testid="checkout-button"]')) {
    if (cart.size > 0) {
      const checkout = document.querySelector<HTMLElement>('#checkout')!;
      checkout.hidden = false;
      checkout.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } else if (target.closest('[data-testid="continue-shopping"]')) {
    cart.clear();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

app.addEventListener('submit', (event) => {
  const form = event.target as HTMLFormElement;
  if (form.id !== 'checkout-form') return;
  event.preventDefault();

  const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
  const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
  const address = (form.elements.namedItem('address') as HTMLInputElement).value.trim();
  const error = document.querySelector<HTMLElement>('[data-testid="form-error"]')!;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !validEmail || !address) {
    error.textContent = 'Enter your name, a valid email address, and delivery address.';
    return;
  }

  document.querySelector<HTMLElement>('#checkout')!.hidden = true;
  document.querySelector<HTMLElement>('#confirmation')!.hidden = false;
  document.querySelector<HTMLElement>('#confirmation')!.scrollIntoView({ behavior: 'smooth' });
});

render();
