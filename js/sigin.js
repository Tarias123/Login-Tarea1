"use strict";

var userSIN = document.getElementById("user-sigin");
var passwordSIN = document.getElementById("password-sigin");
var buttonLogin = document.getElementById("button-login");

buttonLogin.addEventListener("click", (e) => {
  e.preventDefault();

  let userName = userSIN.value.trim();
  let pass = passwordSIN.value.trim();

  if (userName === "" || pass === "") {
    alert("Por favor, rellenar todos los campos");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let userFound = users.find(
    (element) => element.user === userName && element.password === pass
  );

  if (userFound) {
    alert("Usuario logeado correctamente");
    alert(`Bienvenido ${userFound.name}`);
    window.location.href = "homepage.html";

  } else {
    alert("Usuario o contraseña incorrectos");
  }
    

});

