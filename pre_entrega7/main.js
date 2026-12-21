class Producto {
  constructor(id, nombre, precio, stock) {
    ((this.id = id),
      (this.nombre = nombre),
      (this.precio = precio),
      (this.stock = stock));
  }

  vender(cantidad) {
    this.stock = this.stock - cantidad;
  }
}

const camisaBoxyFire = new Producto(1212, "Camisa Boxy Fire", 33000, 3);
const chombaJairo = new Producto(1213, "Chomba Jairo", 25000, 7);
const musculosaFrevik = new Producto(1214, "Musculosa Frevik", 15000, 15);
const buzoWildwater = new Producto(1215, "Buzo Wildwater", 40000, 0);
const pantalonWide = new Producto(1216, "Pantalon Wide", 60000, 5);
const bermudaLion = new Producto(1217, "Bermuda Lion", 35000, 18);
const gorraHeineken = new Producto(1218, "Gorra Heineken", 20000, 21);

const productos = [
  camisaBoxyFire,
  chombaJairo,
  musculosaFrevik,
  buzoWildwater,
  pantalonWide,
  bermudaLion,
  gorraHeineken,
];

const productosAgregados = [];

const campoProductos = document.querySelectorAll(".input-items");
const botonAgregar = document.querySelector(".boton-agregar");
const contenedorProductos = document.querySelector(".producto-agregado");
const mensajeError = document.querySelector(".mensaje-error");

const agregarProducto = () => {
    let nombre = campoProductos[0].value.trim();
    let precio = Number(campoProductos[1].value);

    if (nombre === "" || campoProductos[1].value === "") {
        mensajeError.textContent = "Por favor, completá todos los campos.";
        return;
    }
    if (precio <= 0) {
    mensajeError.textContent = "El precio debe ser mayor que cero.";
    return;
}

    mensajeError.textContent = "";

    const nuevoProducto = {
        nombre: nombre,
        precio: precio
    };

    productosAgregados.push(nuevoProducto);
};

const renderizarProductos = () => {
    let contenido = "";

    productosAgregados.forEach((producto, indice) => {
        contenido += `<div> <p>${producto.nombre} — $${producto.precio}</p> <button class="boton-eliminar" data-indice="${indice}">Eliminar Producto</button> </div>`;
    });

    contenedorProductos.innerHTML = contenido;

    const botonesEliminar = document.querySelectorAll(".boton-eliminar");

    botonesEliminar.forEach((boton) => {
        boton.addEventListener("click", () => {
            const indice = Number(boton.dataset.indice);
            productosAgregados.splice(indice, 1);
            renderizarProductos();
        });
    });
};

botonAgregar.addEventListener("click", () => {
    agregarProducto();
    renderizarProductos();
    campoProductos[0].value = "";
    campoProductos[1].value = "";
});

