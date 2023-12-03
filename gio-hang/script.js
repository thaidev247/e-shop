let items = Object.keys(window.localStorage)
  .filter((key) => key.includes("cart"))
  .map((key) => {
    return { id: key.replace("cart-", ""), quanity: window.localStorage.getItem(key) };
  });

window.onstorage = () => {
  items = Object.keys(window.localStorage)
    .filter((key) => key.includes("cart"))
    .map((key) => {
      return { id: key.replace("cart-", ""), quanity: window.localStorage.getItem(key) };
    });
  showCart();
  updateCart();
};

const lang = window.localStorage.getItem("lang");

showCart();

function showCart() {
  if (items.length === 0) {
    document.querySelector("#clear-all").classList.add("d-none");
    document.querySelector(
      "main"
    ).innerHTML = `<div class="d-flex justify-content-center mt-5 locale" id="no-product"></div>`;
  } else {
    document.querySelector("#clear-all").classList.remove("d-none");
    document.querySelector("tbody").innerHTML = "";
    document.querySelector("table").classList.add("d-table");
    document.querySelector("table").classList.remove("d-none");
    document.getElementById("clear-all").classList.add("d-flex");
    document.getElementById("clear-all").classList.remove("d-none");
    document.querySelector("main div").classList.remove("d-flex");
    document.querySelector("main div").classList.add("d-none");
    document.querySelector("#confirm").classList.add("d-block");
    getProducts().then((products) => {
      let totalPurchases = 0;
      items.forEach((item, i) => {
        const product = products.find((p) => p.id == item.id);
        if (product) {
          product.quanity = item.quanity;
          createRow(i, product);
          totalPurchases += product.quanity * product.price;
        }
      });
      document.querySelector("#total-purchase").textContent =
        lang === "vi-VN" ? totalPurchases.toLocaleString("vi-VN") + "đ" : toUSCurrency(totalPurchases);
    });
  }
}

function createRow(index, product) {
  const row = document.createElement("tr");
  const indexCell = document.createElement("td");
  const imageCell = document.createElement("td");
  const image = document.createElement("img");
  const nameCell = document.createElement("td");
  const quanityCell = document.createElement("td");
  const priceCell = document.createElement("td");
  const totalCostCell = document.createElement("td");
  const removeCell = document.createElement("td");
  const removeIcon = document.createElement("i");

  indexCell.textContent = index + 1;
  image.src = product.image;
  image.alt = product.name;
  image.style.width = "10rem";
  nameCell.textContent = product.name;
  quanityCell.textContent = product.quanity;
  priceCell.textContent = lang === "vi-VN" ? product.price.toLocaleString("vi-VN") + "đ" : toUSCurrency(product.price);
  totalCostCell.textContent =
    lang === "vi-VN"
      ? (product.price * product.quanity).toLocaleString("vi-VN") + "đ"
      : toUSCurrency(product.price * product.quanity);
  removeIcon.className = "fas fa-trash-alt text-danger";
  removeIcon.style.cursor = "pointer";

  row.appendChild(indexCell);
  row.appendChild(imageCell);
  imageCell.appendChild(image);
  removeCell.appendChild(removeIcon);
  row.appendChild(nameCell);
  row.appendChild(quanityCell);
  row.appendChild(priceCell);
  row.appendChild(totalCostCell);
  row.appendChild(removeCell);

  document.querySelector("table tbody").appendChild(row);

  removeIcon.onclick = () => {
    window.localStorage.removeItem(`cart-${product.id}`);
    row.remove();
    updateCart();
    items = Object.keys(window.localStorage)
      .filter((key) => key.includes("cart"))
      .map((key) => {
        return { id: key.replace("cart-", ""), quanity: window.localStorage.getItem(key) };
      });
    const totalPurchases = document.getElementById("total-purchase");
    const totalValue = parseInt(
      totalPurchases.innerText.replaceAll(".", "").replace(",", "").replace("đ", "").replace("\u0024", "")
    );
    totalPurchases.textContent =
      lang === "vi-VN"
        ? (totalValue - product.price * product.quanity).toLocaleString("vi-VN") + "đ"
        : toUSCurrency(Math.abs(totalValue * 24260 - product.price * product.quanity));
  };
}

function clearCart() {
  document.querySelector("table tbody").innerHTML = "";
  document.getElementById("total-purchase").textContent = "0đ";
  Object.keys(window.localStorage)
    .filter((key) => key.startsWith("cart"))
    .forEach((key) => window.localStorage.removeItem(key));
  updateCart();
  items = [];
}

function confirmPurchase(button) {
  if (items.length > 0) {
    const history = items.map((item) => {
      return { id: item.id, quanity: item.quanity, date: new Date().toISOString() };
    });
    const loggedInAccount = JSON.parse(window.localStorage.getItem(window.localStorage.getItem("loggedInAccount")));
    if (loggedInAccount) {
      const oldHistory = loggedInAccount.history;
      if (oldHistory) {
        history.unshift(...oldHistory);
      }
      loggedInAccount.history = history;
      window.localStorage.setItem(loggedInAccount.email, JSON.stringify(loggedInAccount));
    }
    clearCart();
    document.querySelector("table").classList.add("d-none");
    document.getElementById("clear-all").classList.add("d-none");
    document.querySelector("main div").classList.remove("d-none");
    document.querySelector("main div").classList.add("d-flex");
    button.classList.remove("d-block");
    button.classList.add("d-none");
  }
}

async function getProducts() {
  return fetch("/assets/jsons/database.json").then((res) => res.json());
}

function toUSCurrency(input) {
  input = parseInt(input);
  input /= 24260;
  return "$" + Math.round(input).toLocaleString("en-US");
}
