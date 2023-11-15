function generateHeaderAndFooter() {
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");

  // Navbar
  const navBar = document.createElement("nav");
  const navBrand = document.createElement("a");
  const navEnd = document.createElement("div");
  const searchBox = document.createElement("div");
  const searchIcon = document.createElement("i");
  const searchInput = document.createElement("input");
  const cartLink = document.createElement("a");
  const cartIcon = document.createElement("i");
  const cartBadge = document.createElement("span");
  const navAccount = document.createElement("div");
  const signUpButton = document.createElement("button");
  const signInButton = document.createElement("button");
  const signUpLink = document.createElement("a");
  const signInLink = document.createElement("a");
  const avatarLink = document.createElement("div");
  const drawerIcon = document.createElement("i");

  // Sidebar
  const sideBarContainer = document.createElement("div");
  const sideBarHeader = document.createElement("div");
  const closeIcon = document.createElement("i");

  // Footer
  const footerStart = document.createElement("div");
  const footerBrand = document.createElement("a");
  const footerCopy = document.createElement("span");

  // Navbar
  navBrand.href = "/";
  navBrand.className = "text-decoration-none text-primary fs-3 fw-bolder";
  navBrand.textContent = "E-Shop";
  navEnd.className = "nav-end";
  searchBox.className = "search-box";
  searchIcon.className = "fas fa-search";
  searchInput.type = "search";
  searchInput.placeholder = "Nhập tên sản phẩm...";
  cartLink.href = "/gio-hang/";
  cartLink.className = "position-relative";
  cartIcon.className = "fas fa-cart-shopping text-primary";
  cartBadge.className =
    "cart-badge position-absolute top-0 start-100 translate-middle badge bg-danger border border-light rounded-circle";
  cartBadge.innerText = "1";
  navAccount.className = "nav-account";
  signUpButton.className = "btn btn-link text-decoration-none";
  signUpButton.textContent = "Đăng Ký";
  signInButton.className = "btn btn-primary";
  signInButton.textContent = "Đăng Nhập";
  signUpLink.href = "/dang-ky/";
  signInLink.href = "/dang-nhap/";
  avatarLink.className = "dropdown d-none";
  avatarLink.innerHTML = `<img 
                            class="dropdown-toggle"
                            data-bs-toggle="dropdown"
                            src="https://avatars.githubusercontent.com/u/739984?v=4" 
                            width="40" height="40" 
                            style="border-radius: 50%; border: 2px solid var(--bs-primary); cursor: pointer;"
                          >
                          <ul class="dropdown-menu">
                            <li class="dropdown-item"><a class="text-decoration-none" href="/tai-khoan/">Thông tin tài khoản</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li class="dropdown-item"><a id="logout" class="text-decoration-none text-danger" href="${window.location.href}">Đăng xuất</a></li>                           
                          </ul>`;
  drawerIcon.className = "fas fa-bars drawer-icon";
  drawerIcon.setAttribute("data-bs-toggle", "offcanvas");
  drawerIcon.setAttribute("data-bs-target", "#sidebar");

  // Sidebar
  sideBarContainer.className = "offcanvas offcanvas-end";
  sideBarContainer.id = "sidebar";
  sideBarHeader.className = "sidebar-header";
  closeIcon.className = "fas fa-times";
  closeIcon.setAttribute("data-bs-dismiss", "offcanvas");

  // Footer
  footerStart.className = "footer-start";
  footerBrand.href = "/";
  footerBrand.className = "brand";
  footerBrand.textContent = "E-Shop";
  footerCopy.innerHTML = "2023 &copy; Team 9 CT188/01";

  signUpLink.appendChild(signUpButton);
  signInLink.appendChild(signInButton);
  navAccount.appendChild(signUpLink);
  navAccount.appendChild(signInLink);
  searchBox.appendChild(searchIcon);
  searchBox.appendChild(searchInput);
  cartLink.appendChild(cartIcon);
  cartLink.appendChild(cartBadge);
  navEnd.appendChild(searchBox);
  navEnd.appendChild(cartLink);
  navEnd.appendChild(avatarLink);
  navEnd.appendChild(navAccount);
  navEnd.appendChild(drawerIcon);
  navBar.appendChild(navBrand);
  navBar.appendChild(navEnd);
  sideBarHeader.appendChild(closeIcon);
  sideBarContainer.appendChild(sideBarHeader);
  const sidebarAccount = document.createElement("div");
  sidebarAccount.className = "d-flex w-100 mb-3";
  sidebarAccount.appendChild(signUpLink.cloneNode(true));
  sidebarAccount.appendChild(signInLink.cloneNode(true));
  if (!window.localStorage.getItem("loggedInAccount")) {
    sideBarContainer.appendChild(sidebarAccount);
  }
  sideBarContainer.appendChild(searchBox.cloneNode(true));
  navBar.appendChild(sideBarContainer);

  // Footer
  footerStart.appendChild(footerBrand);
  footerStart.appendChild(footerCopy);

  header.appendChild(navBar);
  footer.appendChild(footerStart);

  if (window.localStorage.getItem("loggedInAccount")) {
    signUpLink.classList.add("d-none");
    signInLink.classList.add("d-none");
    avatarLink.classList.remove("d-none");
    avatarLink.style.marginRight = "-1rem";
  }
}

function handleSearchSubmit(event) {
  if (event.key == "Enter") {
    window.location.href = "/tim-kiem/?q=" + event.target.value;
  }
}

function updateCart() {
  const itemCount = Object.keys(window.localStorage).filter((key) => key.startsWith("cart")).length;
  document.querySelector(".cart-badge").textContent = itemCount > 0 ? itemCount : "";
}

generateHeaderAndFooter();

updateCart();

document.querySelectorAll(".search-box input").forEach((inputEl) => {
  inputEl.addEventListener("keydown", (event) => handleSearchSubmit(event));
});

document.getElementById("logout").onclick = () => {
  window.localStorage.removeItem("loggedInAccount");
  signUpLink.classList.remove("d-none");
  signInLink.classList.remove("d-none");
  avatarLink.classList.add("d-none");
};
