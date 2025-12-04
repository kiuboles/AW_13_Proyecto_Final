document.getElementById("formRegistro").addEventListener("submit", e => {
    e.preventDefault();
    
    const user = document.getElementById("user").value.trim();
    const pass = document.getElementById("pass").value.trim();

    if (user === "" || pass === "") {
        alert("Por favor llena todos los campos.");
        return;
    }
    const users = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (users.some(u => u.user === user)) {
        alert("Ese usuario ya existe");
        return;
    }

    users.push({ user, pass });
    localStorage.setItem("usuarios", JSON.stringify(users));
    alert("Registrado correctamente");

    window.location = "index.html";
});
