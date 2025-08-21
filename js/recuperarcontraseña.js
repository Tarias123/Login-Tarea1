'use strict';

document.getElementById("recoverForm").addEventListener("submit", function(e) {
    e.preventDefault(); // evita que recargue la página

    let usuario = document.getElementById("user-recover").value.trim();
    let msg = document.getElementById("msg-recover");

    // Obtener datos del localStorage
       let user = JSON.parse(localStorage.getItem("users")) || [];

    // Buscar el usuario
    let encontrado = user.find(u => u.user === usuario);

    if (encontrado) {
        msg.style.color = "green";
        msg.textContent = `✅ Tu contraseña es: ${encontrado.password}`;
    } else {
        msg.style.color = "red";
        msg.textContent = "❌ Usuario no encontrado.";
    }
});
