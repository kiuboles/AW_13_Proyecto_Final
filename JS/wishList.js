const listaDeseosClaveBase = 'juegosWishList';
const carritoClaveBase = 'juegosCarrito';
const usuarioClave = 'usuarioActual';

let listaDeseos = [];
let carritoCompra = [];

const contenedorListaDeseos = document.getElementById("contenedorListaDeseos");
const textoBienvenida = document.getElementById("textoBienvenida");

function obtenerClaveUsuario(base) {
    const usuario = localStorage.getItem(usuarioClave);
    return usuario ? `${base}_${usuario}` : base;
}

function cargarDatosUsuario() {
    listaDeseos = JSON.parse(localStorage.getItem(obtenerClaveUsuario(listaDeseosClaveBase))) || [];
    carritoCompra = JSON.parse(localStorage.getItem(obtenerClaveUsuario(carritoClaveBase))) || [];
}

function guardarListaDeseos() {
    localStorage.setItem(obtenerClaveUsuario(listaDeseosClaveBase), JSON.stringify(listaDeseos));
}

function guardarCarrito() {
    localStorage.setItem(obtenerClaveUsuario(carritoClaveBase), JSON.stringify(carritoCompra));
}

function mostrarUsuario() {
    const usuario = localStorage.getItem(usuarioClave);
    if (usuario) textoBienvenida.textContent = `Bienvenido, ${usuario}`;
}

function cerrarSesion() {
    localStorage.removeItem(usuarioClave);
    window.location.href = "index.html";
}

function actualizarContadorListaDeseos() {
    document.getElementById('contadorListaDeseos').textContent = listaDeseos.length;
}

function actualizarContadorCarrito() {
    document.getElementById('contadorCarrito').textContent = carritoCompra.length;
}

// --- ACCIONES ---
function removerListaDeseos(indice) {
    listaDeseos.splice(indice, 1);
    guardarListaDeseos();
    cargarListaDeseos();
    actualizarContadorListaDeseos();
}

function moverCarrito(indice) {
    const item = listaDeseos[indice];
    carritoCompra.push({
        tituloJuego: item.tituloJuego,
        precioItem: 0,
        imagenUrl: item.imagenUrl
    });
    guardarCarrito();
    removerListaDeseos(indice);
    actualizarContadorCarrito();
    alert("Juego movido al carrito.");
}

function vaciarListaDeseos() {
    if (!confirm("¿Estás seguro de que quieres vaciar la lista de deseos?")) return;
    listaDeseos = [];
    guardarListaDeseos();
    cargarListaDeseos();
    actualizarContadorListaDeseos();
}

function cargarListaDeseos() {
    contenedorListaDeseos.innerHTML = "";

    if (listaDeseos.length === 0) {
        contenedorListaDeseos.innerHTML = "<p>No hay juegos en tu lista de deseos.</p>";
        return;
    }

    listaDeseos.forEach((juego, i) => {
        contenedorListaDeseos.innerHTML += `
            <div class="col-md-4 col-lg-3 mb-4">
                <div class="card bg-secondary h-100 text-white">
                    <img src="${juego.imagenUrl}" class="card-img-top">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${juego.tituloJuego}</h5>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-success btn-sm" onclick="moverCarrito(${i})">
                            <i class="bi bi-cart-plus"></i> Mover al Carrito
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="removerListaDeseos(${i})">
                    bi-trash"></i> Remover
                        </button>
                    </div>
                </div>
            </d>
        `;
    });
}

// --- INICIO ---
cargarDatosUsuario();
cargarListaDeseos();
actualizarContadorListaDeseos();
actualizarContadorCarrito();
mostrarUsuario();
