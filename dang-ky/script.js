function onFormSubmit(form, event) {
  event.preventDefault();
  if (!form.terms.checked) {
    alert("Vui lòng đồng ý các Điều khoản và Chính sách");
    return;
  }
  const newAccount = {
    name: form.name.value,
    email: form.email.value,
    phoneNumber: form.phoneNumber.value,
    address: form.address.value,
    password: form.password.value,
  };

  const rePassword = form.rePassword.value;

  if (window.localStorage.getItem(newAccount.email)) {
    alert("Tài khoản đã tồn tại!");
    form.reset();
    return;
  } else {
    if (newAccount.password === rePassword) {
      const accountString = JSON.stringify(newAccount, null, 2);
      window.localStorage.setItem(newAccount.email, accountString);
      window.localStorage.setItem("loggedInAccount", newAccount.email);
      window.location.href = "/";
    } else {
      alert("Mật khẩu không khớp!");
    }
  }
}
