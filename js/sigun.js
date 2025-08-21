"use strict";

var nameSGN = document.getElementById("name-sigun");
var user = document.getElementById("user-sigun");
var password = document.getElementById("password-sigun");
var buttonsigun = document.getElementById("button-sigun");

buttonsigun.addEventListener("click", (e) => {
  e.preventDefault();
  let name = nameSGN.value.trim();
  let userName = user.value.trim();
  let pass = password.value.trim();

  if (name === "" || userName === "" || pass === "") {
    alert("Porfavor rellenar todos los campos");
    return;
  }
  registerUser(name, userName, pass);

  alert("Usuario registrado correctamente");
  window.location.href = "index.html";
});

function registerUser(name, username, password) {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let newUser = {
    name: name,
    user: username,
    password: password,
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
}
