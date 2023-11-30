const accountInfo = JSON.parse(window.localStorage.getItem(window.localStorage.getItem("loggedInAccount")));
const lang = window.localStorage.getItem("lang");

if (accountInfo) {
  document.getElementById("info").innerHTML = `<b class="locale" id="name">Tên</b>
        <p>${accountInfo.name}</p>
        <b class="locale" id="email">Email</b>
        <p>${accountInfo.email}</p>
        <b class="locale" id="phone-number">Số điện thoại</b>
        <p>${accountInfo.phoneNumber}</p>
        <b class="locale" id="address">Địa chỉ</b>
        <p>${accountInfo.address}</p>`;
  document.getElementById("avatar").classList.remove("d-none");

  fetch("/assets/jsons/database.json").then((response) =>
    response.json().then((data) => {
      let history = [];
      accountInfo.history.forEach((h) => {
        history.push(data.find((i) => i.id === h.id));
      });
      history = history.map((h, i) => {
        return { ...h, quanity: accountInfo.history[i].quanity, date: accountInfo.history[i].date };
      });
      history.forEach((item, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${index + 1}</td>
                       <td>${item.name}</td>
                       <td>${item.quanity}</td>
                       <td>${new Date(item.date).toLocaleString(lang)}</td>`;
        document.querySelector("tbody").appendChild(row);
      });
    })
  );
}

function sortByDate(array) {
  return array.sort(function (a, b) {
    var dateA = new Date(a.date);
    var dateB = new Date(b.date);
    return dateA - dateB;
  });
}
