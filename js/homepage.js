'use strict';

let body = document.querySelector("body");

// Recuperar solo el usuario que inició sesión
let currentUser = JSON.parse(localStorage.getItem("users"));

if (currentUser) {
    body.innerHTML = `
    <div class="container">
        <div class="card" id="flipCard">
            <h1>Bienvenido</h1>
            <p><strong>Nombre:</strong> ${currentUser.name}</p>
            <p><strong>Usuario:</strong> ${currentUser.user}</p>
            <button id="logoutBtn">Cerrar sesión</button>
        </div>
    </div>
    `;

    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("currentUser"); // borramos el usuario activo
        window.location.href = "index.html"; // redirige al login
    });

} else {
    body.innerHTML = "<h2>No hay usuario logeado</h2>";
}
