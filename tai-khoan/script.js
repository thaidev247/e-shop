const accountInfo = JSON.parse(window.localStorage.getItem(window.localStorage.getItem("loggedInAccount")));

if (accountInfo) {
    document.getElementById("account-info").innerHTML = `<b>Tên</b>
        <p>${accountInfo.name}</p>
        <b>Email</b>
        <p>${accountInfo.email}</p>
        <b>Số điện thoại</b>
        <p>${accountInfo.phoneNumber}</p>
        <b>Địa chỉ</b>
        <p>${accountInfo.address}</p>`;
    document.getElementById("avatar").classList.remove("d-none");

    fetch("/assets/database/database.json").then((response) =>
      response.json().then((data) => {
        let history = data.filter((i) => accountInfo.history.find((h) => h.id === i.id));
        history = history.map((h, i) => {
          return { ...h, quanity: accountInfo.history[i].quanity, date: accountInfo.history[i].date };
        });
        history.forEach((item, index) => {
          const row = document.createElement("tr");
          row.innerHTML = `<td>${index + 1}</td>
                       <td>${item.name}</td>
                       <td>${item.quanity}</td>
                       <td>${item.date}</td>`;
          document.querySelector("tbody").appendChild(row);
        });
      })
    );
}
