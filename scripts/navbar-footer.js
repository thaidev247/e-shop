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
  const cartIcon = document.createElement("i");
  const navAccount = document.createElement("div");
  const signUpButton = document.createElement("button");
  const signInButton = document.createElement("button");
  const signUpLink = document.createElement("a");
  const signInLink = document.createElement("a");
  const drawerIcon = document.createElement("i");

  // Sidebar
  const sideBarContainer = document.createElement("div");

  // Footer
  const footerStart = document.createElement("div");
  const footerBrand = document.createElement("a");
  const footerCopy = document.createElement("span");

  // Navbar
  navBrand.href = "/";
  navBrand.className = "brand";
  navBrand.textContent = "E-Shop";
  navEnd.className = "nav-end";
  searchBox.className = "search-box";
  searchIcon.className = "fas fa-search";
  searchInput.type = "text";
  searchInput.placeholder = "Nhập tên sản phẩm...";
  cartIcon.className = "fas fa-cart-shopping";
  navAccount.className = "nav-account";
  signUpButton.className = "button button-ghost";
  signUpButton.textContent = "Đăng Ký";
  signInButton.className = "button button-primary";
  signInButton.textContent = "Đăng Nhập";
  signUpLink.href = "/dang-ky";
  signInLink.href = "/dang-nhap";
  drawerIcon.className = "fas fa-bars drawer-icon";
  drawerIcon.setAttribute("data-bs-toggle", "drawer");
  drawerIcon.setAttribute("data-bs-target", "#sidebar");

  // Sidebar
  sideBarContainer.className = "offcanvas offcanvas-end";

  // Footer
  footerStart.className = "footer-start";
  footerBrand.href = "/";
  footerBrand.className = "brand";
  footerBrand.textContent = "E-Shop";
  footerCopy.innerHTML = "2023 &copy; Team 9 CT188/01";

  // Navbar
  signUpLink.appendChild(signUpButton);
  signInLink.appendChild(signInButton);
  navAccount.appendChild(signUpLink);
  navAccount.appendChild(signInLink);
  searchBox.appendChild(searchIcon);
  searchBox.appendChild(searchInput);
  navEnd.appendChild(searchBox);
  navEnd.appendChild(cartIcon);
  navEnd.appendChild(navAccount);
  navBar.appendChild(navBrand);
  navBar.appendChild(navEnd);

  // Footer
  footerStart.appendChild(footerBrand);
  footerStart.appendChild(footerCopy);

  header.appendChild(navBar);
  footer.appendChild(footerStart);
}

generateHeaderAndFooter();