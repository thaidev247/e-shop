async function getProducts() {
  return fetch("/assets/database/database.json").then((res) => res.json());
}

function generateProducts(products = [], destination = "") {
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
    productContainer.id = product.id;
    productImage.className = "product-image";
    productImage.src = product.image;
    productInfo.className = "product-info";
    productName.className = "product-name";
    productName.textContent = product.name;
    productPrice.className = "product-price";
    productPrice.textContent = product.price[0].toLocaleString("vi-VN") + "đ";
    productColors.className = "flex w-full";
    productRating.className = "flex w-full";
    ramAndStorage.className = "flex justify-between";
    buyNowContainer.className = "flex justify-between items-center";
    buyNowButton.className = "button button-primary";
    buyNowButton.textContent = "Mua Ngay";
    addToCartContainer.className = "flex items-center";
    quanityInput.id = product.id;
    quanityInput.className = "quanity-input";
    quanityInput.type = "number";
    quanityInput.min = 1;
    quanityInput.max = 100;
    quanityInput.value = 1;
    addToCartIcon.className = "fas fa-cart-plus add-to-cart";
    addToCartIcon.id = product.id;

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
      star.className = "fas fa-star";
      star.style.color = "var(--orange)";
      star.style.fontSize = "1.2rem";
      productRating.appendChild(star);
    }

    for (let i = 0; i < 5 - starCount; i++) {
      const star = document.createElement("i");
      star.className = "fas fa-star";
      star.style.color = "var(--gray-400)";
      star.style.fontSize = "1.2rem";
      productRating.appendChild(star);
    }

    ramAndStorage.appendChild(productRam);
    ramAndStorage.appendChild(productStorage);
    addToCartContainer.appendChild(quanityInput);
    addToCartContainer.appendChild(addToCartIcon);
    buyNowContainer.appendChild(buyNowButton);
    buyNowContainer.appendChild(addToCartContainer);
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
