function login() {
    const user = document.getElementById("user").value.trim();
    const pass = document.getElementById("password").value.trim();
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const encontrado = usuarios.find(u => u.user === user && u.pass === pass);

    if (encontrado) {
        localStorage.setItem("usuarioActual", user);;
        window.location.href = "menuPrincipal.html";
    } else {
        document.getElementById("msg").innerText = "Usuario o contraseña incorrectos";
    }
}
localStorage.setItem("usuarioActual", user);

