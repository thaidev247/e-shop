function onFormSubmit(form, event) {
  const lang = window.localStorage.getItem("lang");
  event.preventDefault();
  if (!form.terms.checked) {
    alert(lang === "vi-VN" ? "Vui lòng đồng ý các Điều khoản và Chính sách bảo mật" : "Please agree to the Terms Of Use & Privacy Policy");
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
    alert(lang === "vi-VN" ? "Tài khoản đã tồn tại!" : "Account already exists!");
    form.reset();
    return;
  } else {
    if (newAccount.password.length < 8) {
      alert(lang === "vi-VN" ? "Mật khẩu phải có ít nhất 8 ký tự!" : "Password must have at least 8 characters!");
      return;
    }
    if (newAccount.password === rePassword) {
      const accountString = JSON.stringify(newAccount, null, 2);
      window.localStorage.setItem(newAccount.email, accountString);
      window.localStorage.setItem("loggedInAccount", newAccount.email);
      window.location.href = "/";
    } else {
      alert(lang === "vi-VN" ? "Mật khẩu không khớp!" : "Password does not match!");
    }
  }
}
