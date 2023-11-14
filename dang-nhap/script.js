function onFormSubmit(form, event) {
  event.preventDefault();
  const account = {
    email: form.email.value,
    password: form.password.value,
  };

  if (!window.localStorage.getItem(account.email)) {
    alert("Tài khoản không tồn tại!");
    return;
  } else {
    const savedAccountString = window.localStorage.getItem(account.email);
    const savedAcount = JSON.parse(savedAccountString);
    if (savedAcount.password === account.password) {
      window.localStorage.setItem("loggedInAccount", account.email);
      window.location.href = "/"
    } else {
        alert("Mật khẩu không đúng!");
    }
  }
}
