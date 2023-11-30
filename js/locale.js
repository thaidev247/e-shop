function updateText() {
  fetch("/assets/jsons/text.json").then((response) => {
    response.json().then((text) => {
      let lang = window.localStorage.getItem("lang");
      if (!lang) {
        lang = "vi-VN";
        window.localStorage.setItem("lang", lang);
      }
      $(".locale").each(function () {
        // Lấy id của phần tử
        var elementId = $(this).attr("id");

        // Kiểm tra xem id có tồn tại không
        if (elementId) {
          // Lấy giá trị text tương ứng
          var value = text[lang][elementId];

          // Kiểm tra nếu phần tử là input
          if ($(this).is("input")) {
            // Cập nhật placeholder của input
            $(this).attr("placeholder", value);
          } else {
            // Nếu không phải input, cập nhật innerText
            $(this).text(value);
          }
        }
      });
    });
  });
}

function setLang(lang) {
  const currentLang = window.localStorage.getItem("lang");
  if (currentLang == lang) {
    return;
  }
  window.localStorage.setItem("lang", lang);
  window.location.reload();
}
