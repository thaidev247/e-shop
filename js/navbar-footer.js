function generateHeaderAndFooter() {
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");

  // Navbar
  const navBar = document.createElement("nav");
  const navStart = document.createElement("div");
  const navBrand = document.createElement("a");
  const navMenu = document.createElement("div");
  const navEnd = document.createElement("div");
  const searchBox = document.createElement("div");
  const searchIcon = document.createElement("i");
  const searchInput = document.createElement("input");
  const cartLink = document.createElement("a");
  const cartIcon = document.createElement("i");
  const cartBadge = document.createElement("span");
  const langSwitch = document.createElement("div");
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
  const footerEnd = document.createElement("div");
  const footerBrand = document.createElement("a");
  const footerCopy = document.createElement("span");

  // Navbar
  navBrand.href = "/";
  navBrand.className = "text-decoration-none text-primary fs-3 fw-bolder";
  navBrand.textContent = "E-Shop";
  navMenu.className = "d-none justify-content-between align-items-center ms-4 gap-3 fw-semibold nav-menu";
  navMenu.innerHTML = `<a id="new-products" class="text-decoration-none locale" href="/san-pham-moi/"></a>
                        <a id="top-sellers" class="text-decoration-none locale" href="/ban-chay/"></a>
                        <a id="news" class="text-decoration-none locale" href="/tin-tuc/"></a>`;
  navStart.className = "d-flex justify-content-between align-items-center";
  navEnd.className = "nav-end";
  searchBox.className = "search-box";
  searchIcon.className = "fas fa-search";
  searchInput.type = "search";
  searchInput.id = "search-hint";
  searchInput.className = "locale";
  cartLink.href = "/gio-hang/";
  cartLink.className = "position-relative";
  cartIcon.className = "fas fa-cart-shopping text-primary";
  cartBadge.className =
    "cart-badge position-absolute top-0 start-100 translate-middle badge bg-danger border border-light rounded-circle";
  cartBadge.innerText = "1";
  langSwitch.className = "dropdown";
  langSwitch.style.cursor = "pointer";
  langSwitch.innerHTML = `<i data-bs-toggle="dropdown" class="fa-solid fa-language text-primary dropdown-toggle"></i>
                          <ul class="dropdown-menu">
                            <li onclick="setLang('vi-VN')" style="cursor: pointer" class="dropdown-item d-flex align-items-center gap-2">
                              <img src="/assets/images/others/vn.jpg" width="30"/>
                              <span>Tiếng Việt</span>
                            </li>  
                            <li onclick="setLang('en-US')" style="cursor: pointer" class="dropdown-item d-flex align-items-center gap-2">
                            <img src="/assets/images/others/us.jpg" width="30"/>
                              <span>English</span>
                            </li>  
                          </ul>`;
  navAccount.className = "nav-account";
  signUpButton.className = "btn btn-link text-decoration-none locale";
  signUpButton.id = "sign-up";
  signInButton.className = "btn btn-primary locale";
  signInButton.id = "sign-in";
  signUpLink.href = "/dang-ky/";
  signInLink.href = "/dang-nhap/";
  avatarLink.className = "dropdown d-none";
  avatarLink.innerHTML = `<img 
                            class="dropdown-toggle"
                            data-bs-toggle="dropdown"
                            src="/assets/images/others/avatar.jpg" 
                            width="40" height="40" 
                            style="border-radius: 50%; border: 2px solid var(--bs-primary); cursor: pointer;"
                          >
                          <ul class="dropdown-menu">
                            <li class="dropdown-item"><a id="account-info" class="text-decoration-none locale" href="/tai-khoan/"></a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li class="dropdown-item"><a id="sign-out" class="text-decoration-none text-danger locale" href="${window.location.href}"></a></li>                           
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
  footerEnd.className = "d-flex flex-column align-items-start justify-content-center gap-2";
  footerEnd.innerHTML = `<div class="d-flex align-items-center text-primary gap-2">
                          <i class="fa-solid fa-phone"></i><span>1900 2023</span>
                        </div>
                        <div class="d-flex align-items-center text-primary gap-2">
                          <i class="fa-solid fa-envelope"></i><span>contact.eshop@hotmail.com</span>   
                        </div>
                        <div class="d-flex align-items-center text-primary gap-2">
                          <i class="fa-solid fa-location-dot"></i><span>Đ. 3/2, P. Xuân Khánh, Q. Ninh Kiều, TP. Cần Thơ</span>
                        </div>`;
  footerBrand.href = "/";
  footerBrand.className = "brand";
  footerBrand.textContent = "E-Shop";
  footerCopy.innerHTML = "2023 &copy; Team 9 CT188/01";

  navStart.appendChild(navBrand);
  navStart.appendChild(navMenu);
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
  navEnd.appendChild(langSwitch);
  navEnd.appendChild(avatarLink);
  navEnd.appendChild(navAccount);
  navEnd.appendChild(drawerIcon);
  navBar.appendChild(navStart);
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
  sideBarContainer.innerHTML += `<div class="d-flex flex-column gap-3 mt-3">
                                  <a id="new-products" class="text-decoration-none locale" href="/san-pham-moi/"></a>
                                  <a id="top-sellers" class="text-decoration-none locale" href="/ban-chay/"></a>
                                  <a id="news" class="text-decoration-none locale" href="/tin-tuc/"></a>
                                </div>`;
  navBar.appendChild(sideBarContainer);

  // Footer
  footerStart.appendChild(footerBrand);
  footerStart.appendChild(footerCopy);

  header.appendChild(navBar);
  footer.appendChild(footerStart);
  footer.appendChild(footerEnd);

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

document.getElementById("sign-out").onclick = () => {
  window.localStorage.removeItem("loggedInAccount");
  signUpLink.classList.remove("d-none");
  signInLink.classList.remove("d-none");
  avatarLink.classList.add("d-none");
};
