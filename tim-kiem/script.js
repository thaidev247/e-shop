const searchParams = new URL(window.location.href).searchParams;
const query = searchParams.get("q");

if (query) {
  document.querySelector(".search-box input").value = query;
  document.title = "Kết quả cho: " + query;

  search(query);
}

function search(query = "") {
  fetch("/assets/jsons/database.json").then((response) => {
    response.json().then((data) => {
      const result = data.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));

      document.getElementById("sort").addEventListener("change", (event) => {
        reGenerateProducts(event.target.value, result);
        updateText();
      });

      document.querySelector("body h3").innerHTML += ` "${query}"`;
      const sortOption = window.localStorage.getItem("sort");
      reGenerateProducts(sortOption || "1", result);

      document.querySelector(".sort select").value = sortOption || "1";
      document.querySelector(".sort select").addEventListener("change", (event) => {
        reGenerateProducts(event.target.value, result);
      });
    });
  });
}
