import ProductList from "./../common/models/ProductList.js";
import Api from "./../common/api/productApi.js";
import Cart from "./../common/models/Cart.js";
const api = new Api();
const productList = new ProductList();
const cart = new Cart();
fetchListProduct();
loadCartFromStorage();
function getID(id) {
  return document.getElementById(id);
}
//render danh sách sản phẩm ra UI
function renderListProduct(data) {
  getID("productCount").innerHTML = `${data.length} sản phẩm`;
  if (data.length === 0) {
    getID("productList").innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-control bg-frame px-6 py-14 text-center">
        <p class="text-[15px] font-semibold text-ink">Không tìm thấy sản phẩm phù hợp.</p>
        <p class="mt-1 text-sm text-muted">Thử từ khóa khác hoặc chọn "Tất cả" để xem toàn bộ sản phẩm.</p>
      </div>`;
    return;
  }
  let content = "";
  data.forEach((product) => {
    content += `<div id="product-${product.id}" class="flex flex-col rounded-xl border border-line bg-white p-2.5 transition hover:border-control hover:shadow-card md:p-3">
            <div class="flex h-[150px] items-center justify-center overflow-hidden rounded-lg bg-frame md:h-[166px]">
              <img src="${product.img}" alt="${product.name}" class="h-full w-full object-contain p-2.5">
            </div>
            <h3 class="mt-3.5 min-h-[40px] text-[13px] font-semibold leading-5 md:mt-4 md:min-h-[44px] md:text-[15px] md:leading-[22px]">${product.name}</h3>
            <p class="mt-1 line-clamp-2 min-h-[32px] text-[11px] leading-4 text-muted md:min-h-[36px] md:text-xs md:leading-[18px]" title="${product.desc}">${product.desc}</p>
            <p class="mt-1.5 text-base font-bold text-brand md:mt-3 md:text-[21px]">${product.price.toLocaleString("vi-VN")} ₫</p>
            <ul class="mb-4 mt-2 space-y-1 text-[11px] text-muted md:mt-3 md:text-xs">
              <li class="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="mt-px h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
                <span class="min-w-0 break-words">${product.screen}</span>
              </li>
              <li class="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="mt-px h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                <span class="min-w-0 break-words">${product.backCamera}</span>
              </li>
              <li class="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="mt-px h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>
                <span class="min-w-0 break-words">${product.frontCamera}</span>
              </li>
            </ul>
            <button 
                    onclick="addToCart('${product.id}')"
                    type="button"
                    class="mt-auto inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-brand text-[13px] font-semibold text-brand transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 md:h-[42px] md:text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              Thêm vào giỏ
            </button>
          </div>`;
  });
  getID("productList").innerHTML = content;
}
function fetchListProduct() {
  const promise = api.getListProductAPI();
  promise
    .then(function (rs) {
      productList.setProducts(rs.data);
      renderListProduct(productList.getProducts());
    })
    .catch(function (error) {
      console.log(error);
    });
}
//kết hợp search và filter product
function applySearchAndFilter() {
  const typeFilter = getID("typeFilter").value;
  const searchKeyword = getID("searchInput").value;
  const productsByType = productList.filterByType(typeFilter);
  const productsByName = productList.searchByName(searchKeyword);
  const filteredProducts = productsByType.filter((product) =>
    productsByName.includes(product),
  );
  renderListProduct(filteredProducts);
}
window.applySearchAndFilter = applySearchAndFilter;
//thêm sản phẩm vào giỏ hàng
function addToCart(productId) {
  const product = productList.findById(productId);

  if (cart.findIndexById(productId) === -1) {
    cart.addItem(product);
  } else {
    cart.updateQuantity(productId, 1);
  }
  saveCartToStorage();
  renderCart();
  showToast(`Đã thêm ${product.name} vào giỏ hàng!`);
}
window.addToCart = addToCart;
//lưu giỏ hàng vào localStorage
function saveCartToStorage() {
  cart.saveToStorage();
}
//lấy giỏ hàng từ localStorage
function loadCartFromStorage() {
  cart.loadFromStorage();
  renderCart();
}
//render giỏ hàng ra UI
function renderCart() {
  if (cart.items.length === 0) {
    getID("cartEmpty").style.display = "flex";
    getID("cartTable").style.display = "none";
    getID("cartFooter").style.display = "none";
    getID("cartBody").innerHTML = "";
    getID("cartTotal").innerHTML = "0";
    getID("cartTotalQuantity").innerHTML = "0 sản phẩm";
    getID("cartCount").innerHTML = "0";
    return;
  }
  getID("cartEmpty").style.display = "none";
  getID("cartTable").style.display = "table";
  getID("cartFooter").style.display = "block";
  let content = "";
  cart.items.forEach((item) => {
    content += `<tr>
              <td class="w-[66px] py-4 align-top md:w-[87px] md:py-5">
                <img
                  src="${item.img}"
                  alt="${item.name}"
                  class="h-[54px] w-[54px] rounded-lg bg-frame object-contain p-1 md:h-[74px] md:w-[74px]"
                />
              </td>
              <td class="py-4 align-top md:py-5">
                <p class="text-[13px] font-semibold leading-5 md:text-sm">
                  ${item.name}
                </p>
                <p class="mt-1 text-xs text-muted">Đơn giá ${item.price.toLocaleString("vi-VN")} ₫</p>
                <div
                  class="mt-3 inline-flex h-[34px] items-center rounded-lg border border-control"
                >
                  <button
                    onclick="handleQuantityChange('${item.id}', -1)"
                    type="button"
                    aria-label="Giảm số lượng"
                    class="flex h-full w-[30px] items-center justify-center rounded-l-lg hover:bg-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                  <span class="w-8 text-center text-[13px]">${item.quantity}</span>
                  <button
                    onclick="handleQuantityChange('${item.id}', 1)"
                    type="button"
                    aria-label="Tăng số lượng"
                    class="flex h-full w-[30px] items-center justify-center rounded-r-lg hover:bg-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  </button>
                </div>
              </td>
              <td class="py-4 text-right align-top md:py-5">
                <div
                  class="flex h-full min-h-[88px] flex-col items-end justify-between"
                >
                  <button
                    type="button"
                    aria-label="Xóa sản phẩm"
                    class="rounded p-1 text-muted hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    onclick="handleRemoveItem('${item.id}')"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      <line x1="10" x2="10" y1="11" y2="17" />
                      <line x1="14" x2="14" y1="11" y2="17" />
                    </svg>
                  </button>
                  <span
                    class="whitespace-nowrap text-[13px] font-bold text-brand md:text-sm"
                    >${item.getSubtotal().toLocaleString("vi-VN")} ₫</span
                  >
                </div>
              </td>
            </tr>`;
  });
  getID("cartBody").innerHTML = content;
  getID("cartTotalQuantity").innerHTML = `${cart.getTotalQuantity()} sản phẩm`;
  getID("cartTotal").innerHTML =
    `${cart.getTotalPrice().toLocaleString("vi-VN")} ₫`;
  getID("cartCount").innerHTML = cart.getTotalQuantity();
}
//Tăng giảm số lượng sản phẩm trong giỏ hàng
function handleQuantityChange(id, delta) {
  cart.updateQuantity(id, delta);
  saveCartToStorage();
  renderCart();
}
window.handleQuantityChange = handleQuantityChange;
//Xóa sản phẩm khỏi giỏ hàng
function handleRemoveItem(id) {
  cart.removeItem(id);
  saveCartToStorage();
  renderCart();
}
window.handleRemoveItem = handleRemoveItem;
//Thanh toán giỏ hàng
function handleCheckout() {
  if (cart.items.length === 0) {
    showToast(
      "Giỏ hàng trống. Vui lòng thêm sản phẩm trước khi thanh toán.",
      "warning",
    );
    return;
  }
  cart.clear();
  saveCartToStorage();
  renderCart();
  showToast("Thanh toán thành công. Cảm ơn bạn đã mua hàng!");
}
window.handleCheckout = handleCheckout;
//Hiện thông báo Toast
const TOAST_DURATION = 3000;
const TOAST_ICON_BASE =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg";
const TOAST_ICONS = {
  success: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  warning: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4"/><path d="M12 16h.01"/><circle cx="12" cy="12" r="10"/></svg>`,
};
let toastTimer;

function showToast(message, type = "success") {
  const icon = getID("toastIcon");
  if (type === "success") {
    icon.className = `${TOAST_ICON_BASE} bg-green-100 text-green-600`;
  } else {
    icon.className = `${TOAST_ICON_BASE} bg-amber-100 text-amber-600`;
  }
  icon.innerHTML = TOAST_ICONS[type];
  getID("toastMessage").innerHTML = message;

  getID("toast").classList.remove("hidden");
  getID("toast").classList.add("flex");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, TOAST_DURATION);
}

function hideToast() {
  getID("toast").classList.add("hidden");
  getID("toast").classList.remove("flex");
}
window.hideToast = hideToast;
//Trả focus về nút giỏ hàng
function focusCartButton() {
  getID("cartButton").focus();
}
window.focusCartButton = focusCartButton;

//show sản phẩm khi bấm vào nút Xem sản phẩm trên banner
function showBannerProduct() {
  const BANNER_KEYWORD = "S26 Ultra";
  const bannerProduct = productList.searchByName(BANNER_KEYWORD)[0];
  if (bannerProduct) {
    getID(`product-${bannerProduct.id}`).scrollIntoView({ behavior: "smooth" });
  } else {
    getID("products").scrollIntoView({ behavior: "smooth" });
  }
}
window.showBannerProduct = showBannerProduct;
