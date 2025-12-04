const carritoClaveBase = "juegosCarrito";
const historialClaveBase = "juegosComprados";
const usuarioClave = "usuarioActual";

class Juego {
    constructor(titulo, precio, imagen) {
        this.tituloJuego = titulo;
        this.precioItem = precio;
        this.imagenUrl = imagen;
    }
}

class Carrito {
    constructor() {
        this.clave = this.obtenerClaveUsuario(carritoClaveBase);
        this.articulos = JSON.parse(localStorage.getItem(this.clave)) || [];
    }

    obtenerClaveUsuario(base) {
        const usuario = localStorage.getItem(usuarioClave);
        return usuario ? `${base}_${usuario}` : base;
    }

    guardar() {
        localStorage.setItem(this.clave, JSON.stringify(this.articulos));
    }

    agregar(juego) {
        this.articulos.push(juego);
        this.guardar();
    }

    eliminar(index) {
        this.articulos.splice(index, 1);
        this.guardar();
    }

    vaciar() {
        localStorage.removeItem(this.clave);
        this.articulos = [];
    }

    total() {
        return this.articulos
            .reduce((sum, item) => sum + limpiarPrecio(item.precioItem), 0)
            .toFixed(2);
    }
}

class Historial {
    constructor() {
        this.clave = this.obtenerClaveUsuario(historialClaveBase);
        this.registros = JSON.parse(localStorage.getItem(this.clave)) || [];
    }

    obtenerClaveUsuario(base) {
        const usuario = localStorage.getItem(usuarioClave);
        return usuario ? `${base}_${usuario}` : base;
    }

    agregarCompra(compra) {
        this.registros.push(compra);
        localStorage.setItem(this.clave, JSON.stringify(this.registros));
    }
}

function limpiarPrecio(precio) {
    return parseFloat(precio.toString().replace(/[^0-9.]/g, "")) || 0;
}

const listaArticulos = document.getElementById("listaArticulos");
const totalElemento = document.getElementById("precioTotal");
const contadorCarrito = document.getElementById("contadorCarrito");

function cargarYMostrarCarrito() {
    const carrito = new Carrito();
    const articulos = carrito.articulos;

    listaArticulos.innerHTML = "";
    let precioTotal = 0;

    if (articulos.length === 0) {
        listaArticulos.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">Tu carrito de compras esta vacio</td>
            </tr>`;
        totalElemento.textContent = "0.00";
        if (contadorCarrito) contadorCarrito.textContent = 0;
        return;
    }

    articulos.forEach((item, index) => {
        const precio = limpiarPrecio(item.precioItem);
        precioTotal += precio;

        const fila = listaArticulos.insertRow();
        fila.innerHTML = `
            <td><img src="${item.imagenUrl}" style="width:60px;"></td>
            <td>${item.tituloJuego}</td>
            <td>${item.precioItem}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="eliminarArticulo(${index})">
                    Eliminar
                </button>
            </td>
        `;
    });

    totalElemento.textContent = precioTotal.toFixed(2);
    if (contadorCarrito) contadorCarrito.textContent = articulos.length;
}

function actualizarContadorListaDeseos(){
    document.getElemtById('contadorListaDeseos').textContent = lisTaDeseos.length;
}

function eliminarArticulo(index) {
    const carrito = new Carrito();
    carrito.eliminar(index);
    cargarYMostrarCarrito();
}

function vaciarCarrito() {
    if (confirm("¿Estas seguro de que quieres vaciar todo el carrito?")) {
        const carrito = new Carrito();
        carrito.vaciar();
        cargarYMostrarCarrito();
    }
}

function completarCompra() {
    const carrito = new Carrito();
    const articulos = carrito.articulos;

    if (articulos.length === 0) {
        alert("El carrito esta vacio. Agrega juegos antes de comprar.");
        return;
    }

    const historial = new Historial();
    const totalCompra = carrito.total();

    const nuevaCompra = {
        fecha: new Date().toLocaleString(),
        total: totalCompra,
        juegos: articulos
    };

    historial.agregarCompra(nuevaCompra);
    carrito.vaciar();

    alert("Compra completada con exito! Total pagado: $" + totalCompra);
    cargarYMostrarCarrito();
}

document.addEventListener("DOMContentLoaded", cargarYMostrarCarrito);
