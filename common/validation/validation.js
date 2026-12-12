function showError(errorId, message) {
  const error = document.getElementById(errorId);

  error.textContent = message;
  error.classList.remove("hidden");
}

function hideError(errorId) {
  const error = document.getElementById(errorId);

  error.textContent = "";
  error.classList.add("hidden");
}

function isRequired(value, errorId, message) {
  if (String(value).trim() === "") {
    showError(errorId, message);
    return false;
  }
  hideError(errorId);
  return true;
}

function isNumber(value, errorId, message) {
  if (!Number.isFinite(Number(value))) {
    showError(errorId, message);
    return false;
  }
  hideError(errorId);
  return true;
}

function isPositive(value, errorId, message) {
  if (Number(value) <= 0) {
    showError(errorId, message);
    return false;
  }

  hideError(errorId);
  return true;
}

function isLength(value, min, max, errorId, message) {
  const length = value.trim().length;

  if (length < min || length > max) {
    showError(errorId, message);
    return false;
  }
  hideError(errorId);
  return true;
}

function isUrl(value, errorId, message) {
  let isValid = false;

  if (value.startsWith("../img/")) {
    isValid = value.length > "../img/".length && !value.endsWith("/");
  } else if (value.startsWith("https://") || value.startsWith("http://")) {
    try {
      const url = new URL(value);
      isValid = url.hostname !== "";
    } catch {
      isValid = false;
    }
  }

  if (!isValid) {
    showError(errorId, message);
    return false;
  }

  hideError(errorId);
  return true;
}

function isValidType(value, errorId, message) {
  if (value !== "iphone" && value !== "samsung") {
    showError(errorId, message);
    return false;
  }
  hideError(errorId);
  return true;
}

function validateProduct(product, rawPrice) {
  let isValid = true;

  // product name
  if (
    !(
      isRequired(product.name, "nameError", "Product name is required.") &&
      isLength(
        product.name,
        3,
        100,
        "nameError",
        "Name must contain 3-100 characters.",
      )
    )
  ) {
    isValid = false;
  }

  //   price
  if (
    !(
      isRequired(rawPrice, "priceError", "Price is required.") &&
      isNumber(rawPrice, "priceError", "Price must be a number.") &&
      isPositive(rawPrice, "priceError", "Price must be greater than 0.")
    )
  ) {
    isValid = false;
  } // Brand
  if (!isValidType(product.type, "typeError", "Please select a brand.")) {
    isValid = false;
  }

  // Screen
  if (!isRequired(product.screen, "screenError", "Screen is required.")) {
    isValid = false;
  }

  // Back Camera
  if (
    !isRequired(
      product.backCamera,
      "backCameraError",
      "Back camera is required.",
    )
  ) {
    isValid = false;
  }

  // Front Camera
  if (
    !isRequired(
      product.frontCamera,
      "frontCameraError",
      "Front camera is required.",
    )
  ) {
    isValid = false;
  }

  // Image
  if (
    !(
      isRequired(product.img, "imgError", "Image is required.") &&
      isUrl(product.img, "imgError", "Invalid image URL or path.")
    )
  ) {
    isValid = false;
  }

  // Description
  if (!isRequired(product.desc, "descError", "Description is required.")) {
    isValid = false;
  }

  return isValid;
}

export function clearErrors() {
  const errorIds = [
    "nameError",
    "priceError",
    "typeError",
    "screenError",
    "backCameraError",
    "frontCameraError",
    "imgError",
    "descError",
  ];

  errorIds.forEach(function (id) {
    hideError(id);
  });
}

export default validateProduct;
