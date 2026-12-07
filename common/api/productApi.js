const BASE_URL = "https://6afc40c5892984c4494b362d.mockapi.io/api/products";
class Api {
  getListProductAPI() {
    return axios({
      url: `${BASE_URL}`,
      method: "GET",
    });
  }
  addProductAPI(product) {
    return axios({
      url: `${BASE_URL}`,
      method: "POST",
      data: product,
    });
  }
  deleteProductAPI(id) {
    return axios({
      url: `${BASE_URL}/${id}`,
      method: "DELETE",
    });
  }
  getProductByIdAPI(id) {
    return axios({
      url: `${BASE_URL}/${id}`,
      method: "GET",
    });
  }
  updateProductAPI(product) {
    return axios({
      url: `${BASE_URL}/${product.id}`,
      method: "PUT",
      data: product,
    });
  }
}
export default Api;
