const searchParams = new URL(window.location.href).searchParams;
const query = searchParams.get("q");

if (query) {
  document.querySelector(".search-box input").value = query;
  document.title = "Kết quả cho: " + query;

  search(query);
}

function search(query = "") {
  fetch("/assets/database/database.json").then((response) => {
    response.json().then((data) => {
      const result = data.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
      document.querySelector("body h2").textContent = result.length
        ? "Kết quả cho: " + `"${query}"`
        : "Không có kết quả";
      generateProducts(result, "main");
      document.querySelector(".sort select").addEventListener("change", (event) => {
        reGenerateProducts(event.target.value, result);
      });
    });
  });
}
