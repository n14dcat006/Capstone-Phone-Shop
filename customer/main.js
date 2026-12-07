import Products from "./../common/models/Product.js";
import ProductList from "./../common/models/ProductList.js";
import Api from "./../common/api/productApi.js";
const api = new Api();
const productList = new ProductList();
function getID(id) {
  return document.getElementById(id);
}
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
    content += `<div class="flex flex-col rounded-xl border border-line bg-white p-2.5 transition hover:border-control hover:shadow-card md:p-3">
            <div class="flex h-[150px] items-center justify-center overflow-hidden rounded-lg bg-frame md:h-[166px]">
              <img src="${product.img}" alt="${product.name}" class="h-full w-full object-contain p-2.5">
            </div>
            <h3 class="mt-3.5 min-h-[40px] text-[13px] font-semibold leading-5 md:mt-4 md:min-h-[44px] md:text-[15px] md:leading-[22px]">${product.name}</h3>
            <p class="mt-1 line-clamp-2 min-h-[32px] text-[11px] leading-4 text-muted md:min-h-[36px] md:text-xs md:leading-[18px]" title="${product.desc}">${product.desc}</p>
            <p class="mt-1.5 text-base font-bold text-brand md:mt-3 md:text-[21px]">${product.price.toLocaleString("vi-VN")} ₫</p>
            <ul class="mb-4 mt-2 space-y-1 text-[11px] text-muted md:mt-3 md:text-xs">
              <li class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
                <span class="truncate">${product.screen}</span>
              </li>
              <li class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                <span class="truncate">${product.backCamera}</span>
              </li>
              <li class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>
                <span class="truncate">${product.frontCamera}</span>
              </li>
            </ul>
            <button type="button"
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
fetchListProduct();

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
