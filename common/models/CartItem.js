class CartItem {
  // Copy only the fields the cart needs, not the whole Product
  constructor(id, name, price, img, quantity = 1) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.img = img;
    this.quantity = quantity;
  }

  getSubtotal() {
    return this.price * this.quantity;
  }
}

export default CartItem;
