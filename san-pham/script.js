const params = new URLSearchParams(document.location.search);

document.getElementById("id").innerText = "ID Sản phẩm: " + params.get("id");
