import CartItem from "./CartItem.js";

const CART_STORAGE_KEY = "cart";

class Cart {
  constructor() {
    this.items = [];
  }

  findIndexById(id) {
    return this.items.findIndex((item) => item.id === String(id));
  }

  // New product -> add with quantity 1, existing product -> quantity + 1
  addItem(product) {
    const index = this.findIndexById(product.id);
    if (index === -1) {
      const newItem = new CartItem(product.id, product.name, product.price, product.img);
      this.items.push(newItem);
    } else {
      this.items[index].quantity += 1;
    }
  }

  removeItem(id) {
    const index = this.findIndexById(id);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }

  // delta is +1 or -1; an item that reaches 0 is removed
  updateQuantity(id, delta) {
    const index = this.findIndexById(id);
    if (index === -1) {
      return;
    }
    this.items[index].quantity += delta;
    if (this.items[index].quantity <= 0) {
      this.removeItem(id);
    }
  }

  getTotalPrice() {
    return this.items.reduce((total, item) => total + item.getSubtotal(), 0);
  }

  getTotalQuantity() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  clear() {
    this.items = [];
  }

  saveToStorage() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
  }

  // JSON.parse returns plain objects without methods,
  // so each item is rebuilt with new CartItem(...)
  loadFromStorage() {
    const json = localStorage.getItem(CART_STORAGE_KEY);
    if (!json) {
      return;
    }
    try {
      const data = JSON.parse(json);
      this.items = data.map(
        (item) => new CartItem(item.id, item.name, item.price, item.img, item.quantity),
      );
    } catch (error) {
      // Broken data in localStorage: start with an empty cart
      this.items = [];
    }
  }
}

export default Cart;
