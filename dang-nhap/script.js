function onFormSubmit(form, event) {
  event.preventDefault();
  const account = {
    email: form.email.value,
    password: form.password.value,
  };

  const lang = window.localStorage.getItem("lang");

  if (!window.localStorage.getItem(account.email)) {
    alert(lang === "vi-VN" ? "Tài khoản không tồn tại!" : "Account does not exist!");
    return;
  } else {
    const savedAcount = JSON.parse(window.localStorage.getItem(account.email));
    if (savedAcount.password === account.password) {
      window.localStorage.setItem("loggedInAccount", account.email);
      window.location.href = "/"
    } else {
        alert(lang === "vi-VN" ?"Mật khẩu không đúng!" : "Password is incorrect!");
    }
  }
}
$(document).ready(function(){
  $('#eye').click(function(){
    $(this).toggleClass('open');
    $(this).children('i').toggleClass('fa-eye-slash fa-eye')
    if($(this).hasClass('open')){
      $(this).prew().attr('type', 'text');

    }else{
      $(this).prew().attr('type', 'password');
    }
  });
});
