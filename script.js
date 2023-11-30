async function getProducts() {
  return fetch("/assets/jsons/database.json").then((res) => res.json());
}

function generateProducts(products = [], destination = "") {
  document.querySelector(destination).innerHTML = "";
  const lang = window.localStorage.getItem("lang");
  products.forEach((product) => {
    const productContainer = document.createElement("div");
    const productImage = document.createElement("img");
    const productInfo = document.createElement("div");
    const productName = document.createElement("span");
    const productPrice = document.createElement("span");
    const ramAndStorage = document.createElement("div");
    const productRam = document.createElement("div");
    const productStorage = document.createElement("div");
    const productColors = document.createElement("div");
    const productRating = document.createElement("div");
    const buyNowContainer = document.createElement("div");
    const buyNowButton = document.createElement("button");
    const addToCartContainer = document.createElement("div");
    const quanityInput = document.createElement("input");
    const addToCartIcon = document.createElement("i");

    productContainer.className = "product-container";
    productImage.className = "w-100";
    productImage.src = product.image;
    productInfo.className = "product-info";
    productName.className = "product-name";
    productName.textContent = product.name;
    productPrice.className = "product-price";
    productPrice.textContent =
      lang === "vi-VN" ? product.price.toLocaleString(lang) + "đ" : toUSCurrency(product.price);
    productColors.className = "d-flex w-100";
    productRating.className = "d-flex w-100";
    ramAndStorage.className = "ram-storage";
    buyNowContainer.className = "buy-now-container";
    buyNowButton.className = "btn btn-primary";
    buyNowButton.innerHTML = `<span id="add-to" class="locale"></span>`;
    buyNowButton.id = product.id;
    addToCartContainer.className = "flex items-center";
    quanityInput.id = product.id + "-quanity";
    quanityInput.className = "quanity-input h-100";
    quanityInput.type = "number";
    quanityInput.min = 1;
    quanityInput.max = 100;
    quanityInput.value = 1;
    addToCartIcon.className = "fas fa-cart-plus text-white ms-2";

    buyNowButton.onclick = function (event) {
      event.preventDefault();
      addToCart(buyNowButton.id);
    };

    if (product.rams.length > 1) productRam.className = "button-group";
    product.rams.forEach((ram) => {
      const ramButton = document.createElement("button");
      ramButton.className = "button button-xs";
      ramButton.textContent = ram + "GB";
      productRam.appendChild(ramButton);
    });

    if (product.storages.length > 1) productStorage.className = "button-group";
    product.storages.forEach((storage) => {
      const storageButton = document.createElement("button");
      storageButton.className = "button button-xs";
      storageButton.textContent = storage == 1024 ? "1TB" : storage + "GB";
      productStorage.appendChild(storageButton);
    });

    product.colors.forEach((color) => {
      const colorDot = document.createElement("span");
      colorDot.className = "color-dot";
      colorDot.style.backgroundColor = `var(--${color})`;
      productColors.appendChild(colorDot);
    });
    const starCount = parseInt(Math.random() * 4 + 1);
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("i");
      star.className = "fa-solid fa-star";
      star.style.color = "var(--orange)";
      star.style.fontSize = "1.2rem";
      productRating.appendChild(star);
    }

    for (let i = 0; i < 5 - starCount; i++) {
      const star = document.createElement("i");
      star.className = "fa-solid fa-star";
      star.style.color = "var(--gray-400)";
      star.style.fontSize = "1.2rem";
      productRating.appendChild(star);
    }
    buyNowButton.appendChild(addToCartIcon);
    ramAndStorage.appendChild(productRam);
    ramAndStorage.appendChild(productStorage);
    buyNowContainer.appendChild(quanityInput);
    buyNowContainer.appendChild(buyNowButton);
    productInfo.appendChild(productName);
    productInfo.appendChild(productPrice);
    productInfo.appendChild(ramAndStorage);
    productInfo.appendChild(productColors);
    productInfo.appendChild(productRating);
    productInfo.appendChild(buyNowContainer);
    productContainer.appendChild(productImage);
    productContainer.appendChild(productInfo);

    document.querySelector(destination).appendChild(productContainer);
  });
}

function reGenerateProducts(sortOptions, products) {
  window.localStorage.setItem("sort", sortOptions);
  switch (sortOptions) {
    case "1":
      return generateProducts(sortProducts(products, "name", "asc"), "main");
    case "2":
      return generateProducts(sortProducts(products, "name", "desc"), "main");
    case "3":
      return generateProducts(sortProducts(products, "price", "asc"), "main");
    case "4":
      return generateProducts(sortProducts(products, "price", "desc"), "main");
  }
  updateText("en-US");
}

function addToCart(productId) {
  const quanity = parseInt(document.getElementById(productId + "-quanity").value);
  let current = 0;
  if (window.localStorage.getItem(`cart-${productId}`)) {
    current = parseInt(window.localStorage.getItem(`cart-${productId}`));
  }
  const totalQuanity = current + quanity <= 100 ? current + quanity : 100;
  window.localStorage.setItem(`cart-${productId}`, totalQuanity);
  updateCart();
}

function updateCart() {
  const itemCount = Object.keys(window.localStorage).filter((key) => key.startsWith("cart")).length;
  document.querySelector(".cart-badge").textContent = itemCount > 0 ? itemCount : "";
}

function sortProducts(products, sortBy, sortOrder) {
  return products.sort(function (a, b) {
    var fieldA = a[sortBy];
    var fieldB = b[sortBy];

    if (sortBy === "name") {
      return sortOrder === "asc" ? fieldA.localeCompare(fieldB) : fieldB.localeCompare(fieldA);
    } else if (sortBy === "price") {
      return sortOrder === "asc" ? fieldA - fieldB : fieldB - fieldA;
    }
  });
}

function toUSCurrency(input) {
  input = parseInt(input);
  input /= 24260;
  return "$" + Math.round(input).toLocaleString("en-US");
}

updateCart();
window.onstorage = () => {
  updateCart();
};
