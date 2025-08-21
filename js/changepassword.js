'use strict';


var userchange = document.getElementById("user-change");
var passwordchange = document.getElementById("old-password");
var newPassword = document.getElementById("new-password");
var buttonChange = document.getElementById("button-change");

buttonChange.addEventListener("click", (e) => {
  e.preventDefault();
 
  let user = userchange.value.trim();
  let oldPass = passwordchange.value.trim();
  let newPass = newPassword.value.trim();

  if (user === "" || oldPass === "" || newPass === "") {
    alert("Por favor, rellenar todos los campos");
    return;
  }

  changepassword(user , oldPass, newPass);

})

function changepassword( user, oldPass, newPass) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let userindex = users.findIndex(
        (e) => e.user === user  && e.password === oldPass
    );

    if (userindex !== -1) {
        users[userindex].password = newPass;
        localStorage.setItem("users", JSON.stringify(users));
        alert("Contraseña cambiada correctamente");
        window.location.href = "index.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }

}