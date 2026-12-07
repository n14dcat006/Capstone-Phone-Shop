import Product from "./Product.js";

class ProductList {
  constructor() {
    // Display copy of the API data; the server keeps the original
    this.products = [];
  }

  // Convert raw API objects into Product instances
  setProducts(list) {
    this.products = list.map(
      (item) =>
        new Product(
          item.id,
          item.name,
          Number(item.price),
          item.screen,
          item.backCamera,
          item.frontCamera,
          item.img,
          item.desc,
          item.type,
        ),
    );
  }

  getProducts() {
    return this.products;
  }

  // Ids from MockAPI are strings, so compare as strings
  findIndexById(id) {
    return this.products.findIndex((product) => product.id === String(id));
  }

  findById(id) {
    const index = this.findIndexById(id);
    return index === -1 ? null : this.products[index];
  }

  filterByType(type) {
    if (type === "all") {
      return this.products;
    }
    return this.products.filter((product) => product.type === type);
  }

  searchByName(keyword) {
    const normalizedKeyword = keyword.trim().replace(/\s+/g, " ").toLowerCase();
    return this.products.filter((product) =>
      product.name.toLowerCase().includes(normalizedKeyword),
    );
  }

  // Copy before sorting: sort() changes the original array
  sortByPrice(order) {
    const sortedProducts = [...this.products];
    if (order === "asc") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (order === "desc") {
      sortedProducts.sort((a, b) => b.price - a.price);
    }
    return sortedProducts;
  }
}

export default ProductList;
