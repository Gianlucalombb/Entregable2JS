
const IVA = 0.21;

const productos = [
  { id: 1, nombre: "Taza", precio: 1200 },
  { id: 2, nombre: "Vaso", precio: 1680 },
  { id: 3, nombre: "Plato", precio: 2500 }
];

// Intentamos recuperar carrito desde localStorage
const carritoGuardado = JSON.parse(localStorage.getItem("carrito"));
const carrito = carritoGuardado || [];



const contenedorProductos = document.getElementById("contenedor-productos");
const contenedorCarrito = document.getElementById("contenedor-carrito");
const subtotalSpan = document.getElementById("subtotal");
const ivaSpan = document.getElementById("iva");
const totalSpan = document.getElementById("total");
const btnVaciar = document.getElementById("btn-vaciar");




function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}


function buscarProductoPorId(id) {
  return productos.find(producto => producto.id === id);
}


function agregarProductoAlCarrito(id) {
  const producto = buscarProductoPorId(id);

  if (producto) {
    carrito.push(producto);
    guardarCarrito();
    renderizarCarrito();
  }
}


function calcularSubtotal() {
  let subtotal = 0;

  for (let i = 0; i < carrito.length; i++) {
    subtotal += carrito[i].precio;
  }

  return subtotal;
}


function vaciarCarrito() {
  carrito.length = 0;
  guardarCarrito();
  renderizarCarrito();
}


function renderizarProductos() {
  contenedorProductos.innerHTML = "";

  productos.forEach(producto => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-producto";

    tarjeta.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p>ID: ${producto.id}</p>
      <p>Precio: $${producto.precio}</p>
      <button data-id="${producto.id}">Agregar al carrito</button>
    `;

    contenedorProductos.appendChild(tarjeta);
  });

  const botonesAgregar = document.querySelectorAll(".tarjeta-producto button");

  botonesAgregar.forEach(boton => {
    boton.addEventListener("click", () => {
      const id = Number(boton.getAttribute("data-id"));
      agregarProductoAlCarrito(id);
    });
  });
}


function renderizarCarrito() {
  contenedorCarrito.innerHTML = "";

  if (carrito.length === 0) {
    contenedorCarrito.innerHTML = "<p>El carrito está vacío.</p>";
  } else {
    carrito.forEach((producto, indice) => {
      const item = document.createElement("div");
      item.className = "item-carrito";

      item.innerHTML = `
        <h3>${producto.nombre}</h3>
        <p>Precio: $${producto.precio}</p>
        <p>Producto #${indice + 1} en el carrito</p>
      `;

      contenedorCarrito.appendChild(item);
    });
  }

  const subtotal = calcularSubtotal();
  const iva = subtotal * IVA;
  const total = subtotal + iva;

  subtotalSpan.textContent = subtotal.toFixed(2);
  ivaSpan.textContent = iva.toFixed(2);
  totalSpan.textContent = total.toFixed(2);
}



btnVaciar.addEventListener("click", vaciarCarrito);



renderizarProductos();
renderizarCarrito();