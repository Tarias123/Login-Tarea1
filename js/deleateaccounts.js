var deletebutton = document.getElementById('deleateaccounts');

deletebutton.addEventListener('click', () => {
    if (confirm("¿Estás seguro de que deseas eliminar todas las cuentas? Esta acción no se puede deshacer.")) {
        localStorage.removeItem('users');
        alert("Todas las cuentas han sido eliminadas.");
    }
});