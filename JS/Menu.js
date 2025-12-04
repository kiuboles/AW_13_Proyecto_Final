async function traducirTexto(texto) {
    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|es`;
        const resp = await fetch(url);
        const datos = await resp.json();
        return datos.responseData.translatedText || texto;
    } catch {
        return texto;
    }
}

async function obtenerJuego(appid) {
    const respuesta = await fetch(
        `https://cors-anywhere.herokuapp.com/https://store.steampowered.com/api/appdetails?appids=${appid}`
    );

    const datos = await respuesta.json();
    if (!datos[appid]?.success) return null;

    const juego = datos[appid].data;

    const descripcionTraducida = await traducirTexto(juego.short_description || " ");

    return {
        tituloJuego: juego.name,
        imagenMiniatura: juego.header_image,
        descripcionJuego: descripcionTraducida,
        precioJuego: juego.price_overview ? juego.price_overview.final_formatted : "Gratis",
        urlJuego: `https://store.steampowered.com/app/${appid}/`
    };
}

async function cargarJuegos() {
    if (!contenedorJuegos) return;

    contenedorJuegos.innerHTML = "<h4>Cargando juegos...</h4>";

    const listaAppids = [
        570, 730, 620, 1245620, 1085660, 271590,
        377160, 582160, 275850, 524220, 1593500, 346110
    ];

    contenedorJuegos.innerHTML = "";

    for (let id of listaAppids) {
        const juego = await obtenerJuego(id);
        if (!juego) continue;

        contenedorJuegos.innerHTML += `
                <div class="col-md-4 col-lg-3 mb-4">
                    <div class="card bg-secondary h-100 text-white">
                        <img src="${juego.imagenMiniatura}" class="card-img-top">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${juego.tituloJuego}</h5>
                            <p class="card-text small">${juego.descripcionJuego}</p>
                            <span class="badge bg-warning text-dark">${juego.precioJuego}</span>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-success btn-sm" 
                                onclick="agregarCarrito('${juego.tituloJuego}', '${juego.precioJuego}', '${juego.imagenMiniatura}')">
                                <i class="bi bi-cart-plus"></i> Carrito
                            </button>
                            <button class="btn btn-info btn-sm"
                                onclick="agregarListaDeseos('${juego.tituloJuego}', '${juego.imagenMiniatura}')">
                                <i class="bi bi-heart"></i>
                            </button>
                            <a href="${juego.urlJuego}" target="_blank" class="btn btn-info btn-sm">Steam</a>
                        </div>
                    </div>
                </div>
            `;
    }
}
const carritoClaveBase = 'juegosCarrito';
const listaDeseosClaveBase = 'juegosWishList';
const usuarioClave = 'usuarioActual';

let carritoCompra = [];
let listaDeseos = [];

const contenedorJuegos = document.getElementById("contenedorJuegos");
const textoBienvenida = document.getElementById("textoBienvenida");
const btnCerrarSesion = document.getElementById("btnCerrarSesion");


function obtenerClaveUsuario(baseClave) {
    const usuario = localStorage.getItem(usuarioClave);
    return usuario ? `${baseClave}_${usuario}` : baseClave;
}

function cargarDatosUsuario() {
    const claveCarrito = obtenerClaveUsuario(carritoClaveBase);
    const claveDeseos = obtenerClaveUsuario(listaDeseosClaveBase);
    carritoCompra = JSON.parse(localStorage.getItem(claveCarrito)) || [];
    listaDeseos = JSON.parse(localStorage.getItem(claveDeseos)) || [];
}

function mostrarUsuario() {
    const usuario = localStorage.getItem(usuarioClave);

    if (usuario && textoBienvenida) {
        textoBienvenida.textContent = `Bienvenido, ${usuario}`;
    }
}


function cerrarSesion() {
    localStorage.removeItem(usuarioClave);

    cargarDatosUsuario();
    actualizarContadorCarrito();
    actualizarContadorListaDeseos();

    window.location.href = "index.html";
}

function agregarCarrito(tituloJuego, precioJuego, imagenUrl) {
    const claveCarrito = obtenerClaveUsuario(carritoClaveBase);
    cargarDatosUsuario();

    const precioItem = precioJuego === "Gratis" ? 0 : precioJuego;

    carritoCompra.push({
        tituloJuego,
        precioItem,
        imagenUrl
    });
    localStorage.setItem(claveCarrito, JSON.stringify(carritoCompra));

    actualizarContadorCarrito();
    preguntarSiguientePaso();
}

function agregarListaDeseos(tituloJuego, imagenUrl) {
    const claveDeseos = obtenerClaveUsuario(listaDeseosClaveBase);
    cargarDatosUsuario();

    listaDeseos.push({
        tituloJuego,
        imagenUrl
    });

    localStorage.setItem(claveDeseos, JSON.stringify(listaDeseos));
    actualizarContadorListaDeseos();
    alert("Juego agregado a la lista de deseos.");
}

function actualizarContadorCarrito() {
    const elemento = document.getElementById('contadorCarrito');
    if (elemento) elemento.textContent = carritoCompra.length;
}

function actualizarContadorListaDeseos() {
    const elemento = document.getElementById('contadorListaDeseos');
    if (elemento) elemento.textContent = listaDeseos.length;
}

function preguntarSiguientePaso() {
    const seguir = confirm(
        "Juego agregado al carrito ¿Deseas seguir agregando juegos?\n\nAceptar = Continuar, Cancelar = Ir al carrito."
    );

    if (!seguir) {
        window.location.href = "carrito.html";
    }
}
cargarDatosUsuario();
cargarJuegos();
actualizarContadorCarrito();
actualizarContadorListaDeseos();
mostrarUsuario();