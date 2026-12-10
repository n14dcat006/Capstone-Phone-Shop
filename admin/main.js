import Product from "../common/models/Product.js";
import ProductList from "../common/models/ProductList.js";
import Api from "../common/api/productApi.js";
import validateProduct, {
  clearErrors,
} from "../common/validation/validation.js";

const api = new Api();
const productList = new ProductList();
let editingId = null;

function getID(id) {
  return document.getElementById(id);
}

// Sidebar
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", function () {
  sidebar.classList.toggle("hidden");
});

// Product modal
const productModal = new Modal(document.getElementById("productModal"));

const addProductBtn = document.getElementById("addProductBtn");

addProductBtn.addEventListener("click", function () {
  editingId = null;

  getID("productForm").reset();
  clearErrors();

  getID("modalTitle").textContent = "Add Product";
  getID("submitBtn").textContent = "Add Product";

  productModal.show();
});

const closeModalBtn = document.getElementById("closeModalBtn");

closeModalBtn.addEventListener("click", function () {
  productModal.hide();
});

const cancelBtn = document.getElementById("cancelBtn");

cancelBtn.addEventListener("click", function () {
  productModal.hide();
});

// render product table
function renderTable(data) {
  const table = getID("productTable");
  table.innerHTML = "";

  if (data.length === 0) {
    table.innerHTML = `<tr>
    <td colspan="7" class="px-4 py-12 text-center text-slate-500">
    No products found.
    </td>
    </tr>`;
    return;
  }

  data.forEach(function (product) {
    const row = document.createElement("tr");
    row.className = "border-b border-slate-200 hover:bg-slate-50";
    row.innerHTML = `<td class="px-4 py-4"></td>
      <td class="px-4 py-4">
        <img class="w-16 h-16 object-contain" />
      </td>
      <td class="px-4 py-4 font-semibold text-slate-900"></td>
      <td class="px-4 py-4 font-medium whitespace-nowrap"></td>
      <td class="px-4 py-4 capitalize"></td>
      <td class="px-4 py-4 min-w-[240px] whitespace-pre-line"></td>
      <td class="px-4 py-4">
  <div class="flex items-center gap-2">
    <button
      type="button"
      class="edit-btn rounded-lg bg-blue-50 px-3 py-2 font-medium text-brand transition hover:bg-blue-100"
    >
      Edit
    </button>

    <button
      type="button"
      class="delete-btn rounded-lg bg-red-50 px-3 py-2 font-medium text-red-600 transition hover:bg-red-100"
    >
      Delete
    </button>
  </div>
</td>`;

    const cells = row.querySelectorAll("td");

    cells[0].textContent = product.id;
    cells[1].querySelector("img").src = product.img;
    cells[1].querySelector("img").alt = product.name;
    cells[2].textContent = product.name;
    cells[3].textContent = product.price.toLocaleString("vi-VN") + " ₫";
    cells[4].textContent = product.type;
    cells[5].textContent = `Screen: ${product.screen}
    Back: ${product.backCamera}
    Front: ${product.frontCamera}
    ${product.desc}`;
    row.querySelector(".edit-btn").addEventListener("click", function () {
      handleEdit(product.id);
    });
    row.querySelector(".delete-btn").addEventListener("click", function () {
      handleDelete(product.id);
    });
    table.appendChild(row);
  });
}

// render statistics
function renderStatistics() {
  const total = productList.getProducts().length;
  const iphone = productList.filterByType("iphone").length;
  const samsung = productList.filterByType("samsung").length;

  getID("totalProducts").textContent = total;
  getID("totalIphone").textContent = iphone;
  getID("totalSamsung").textContent = samsung;
}

// fetch products
function fetchProducts() {
  api
    .getListProductAPI()
    .then(function (result) {
      productList.setProducts(result.data);
      applyFilters();
      renderStatistics();
    })
    .catch(function (error) {
      console.log(error);
    });
}

fetchProducts();

// get product information
function getProductFromForm() {
  const name = getID("name").value.trim();
  const price = Number(getID("price").value);
  const screen = getID("screen").value.trim();
  const backCamera = getID("backCamera").value.trim();
  const frontCamera = getID("frontCamera").value.trim();
  const img = getID("img").value.trim();
  const desc = getID("desc").value.trim();
  const type = getID("type").value;

  const product = new Product(
    editingId,
    name,
    price,
    screen,
    backCamera,
    frontCamera,
    img,
    desc,
    type,
  );
  return product;
}

// Add product
function handleAdd(product) {
  api
    .addProductAPI(product)
    .then(function (result) {
      console.log(result.data);

      getID("productForm").reset();
      productModal.hide();
      fetchProducts();
    })
    .catch(function (error) {
      console.log(error);
    });
}

// Delete product
function handleDelete(id) {
  const isConfirmed = confirm("Are you sure you want to delete this product?");

  if (isConfirmed) {
    api
      .deleteProductAPI(id)
      .then(function (result) {
        console.log(result.data);
        fetchProducts();
      })
      .catch(function (error) {
        console.log(error);
      });
  }
}

// Edit product
function handleEdit(id) {
  api
    .getProductByIdAPI(id)
    .then(function (result) {
      const product = result.data;

      editingId = product.id;

      getID("name").value = product.name;
      getID("price").value = product.price;
      getID("screen").value = product.screen;
      getID("backCamera").value = product.backCamera;
      getID("frontCamera").value = product.frontCamera;
      getID("img").value = product.img;
      getID("desc").value = product.desc;
      getID("type").value = product.type;

      getID("modalTitle").textContent = "Edit Product";
      getID("submitBtn").textContent = "Update Product";

      clearErrors();
      productModal.show();
    })
    .catch(function (error) {
      console.log(error);
    });
}

// Update product
function handleUpdate(product) {
  api
    .updateProductAPI(product)
    .then(function (result) {
      console.log(result.data);

      getID("productForm").reset();
      editingId = null;
      productModal.hide();
      fetchProducts();
    })
    .catch(function (error) {
      console.log(error);
    });
}

// apply search n sort
function applyFilters() {
  const keyword = getID("searchInput").value;
  const order = getID("sortPrice").value;

  const result = productList.searchByName(keyword);

  if (order === "asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (order === "desc") {
    result.sort((a, b) => b.price - a.price);
  }
  renderTable(result);
}

// search product by name
function handleSearch() {
  applyFilters();
}

getID("searchInput").addEventListener("input", handleSearch);

// sort product by price
function handleSort() {
  applyFilters();
}

// sort event
getID("sortPrice").addEventListener("change", handleSort);

getID("productForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const product = getProductFromForm();
  const rawPrice = getID("price").value;

  if (!validateProduct(product, rawPrice)) {
    return;
  }

  if (editingId === null) {
    handleAdd(product);
  } else {
    handleUpdate(product);
  }
});
