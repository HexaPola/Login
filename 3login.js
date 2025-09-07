const usernameInput = document.getElementById("Username");
const passwordInput = document.getElementById("password");

// حفظ البيانات عند فقدان التركيز
usernameInput.addEventListener("blur", function () {
  localStorage.setItem("input-name", this.value);
});

passwordInput.addEventListener("blur", function () {
  localStorage.setItem("input-password", this.value);
});

// تحميل البيانات المحفوظة عند فتح الصفحة
// window.onload = function () {
//   if (localStorage.getItem("input-name")) {
//     usernameInput.value = localStorage.getItem("input-name");
//   }
//   if (localStorage.getItem("input-password")) {
//     passwordInput.value = localStorage.getItem("input-password");
//   }
// };
