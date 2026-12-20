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

function mostrarProductos() {
  for (const producto of productos) {
    console.log(
      "Detalles del producto: " +
        producto.nombre +
        " | Precio: $" +
        producto.precio,
    );
  }
}

mostrarProductos();

function encontrarProducto(nombreBuscado) {
    return productos.find((producto) => producto.nombre.toLowerCase() === nombreBuscado);
}

let continuarComprando = "si";
let totalUnidades = 0;
let subtotal = 0;
let descuento = 0;

function calcularSubtotal(precio, cantidad) {
  return precio * cantidad;
}

const calcularDescuento = (subtotal) => (subtotal * 20) / 100;

let respuesta = prompt("¿Querés consultar el stock? si/no");
if (respuesta === "si") {
const productosDisponibles = productos.filter((producto) => producto.stock > 0)
console.log(productosDisponibles)
const nombresProductos = productosDisponibles.map((producto) => producto.nombre);
console.log(nombresProductos)
alert("Productos disponibles: " + nombresProductos.join(", "));
}
else { /* empty */ 
  
}

while (continuarComprando === "si") {
  let compra = prompt("Ingrese su producto").toLowerCase();
  let productoEncontrado = encontrarProducto(compra);
  console.log(productoEncontrado);

  if (productoEncontrado && productoEncontrado.stock > 0) {
    alert(
      "Seleccionaste: " + productoEncontrado.nombre + "\nCosto del producto: $" + productoEncontrado.precio);
    let cantidad = Number(prompt("¿Cuántas unidades desea comprar?"));
    if (cantidad > 0 && cantidad <= productoEncontrado.stock) {
      alert ("Cantidad del producto agregado: " + cantidad)
      console.log("Producto agregado");
      totalUnidades = totalUnidades + cantidad;
      subtotal = subtotal + calcularSubtotal(productoEncontrado.precio, cantidad);
      productoEncontrado.vender(cantidad);
      console.log(productoEncontrado.stock);
    } else {
      console.log("Stock insuficiente. Unidades disponibles: " + productoEncontrado.stock);
        alert("Stock insuficiente. Unidades disponibles: " + productoEncontrado.stock);
    }
  } else if (productoEncontrado) {
    console.log("Producto agotado");
    alert("Producto agotado");
  } else {
    console.log("El producto ingresado no existe");
    alert("El producto ingresado no existe");
  }

  continuarComprando = prompt(
    "¿Desea agregar otro producto? (si/no)",
  ).toLowerCase();
}

if (totalUnidades >= 3) {
  descuento = calcularDescuento(subtotal);
  alert("¡Has obtenido un 20% de descuento!");
} else {
  console.log("No corresponde aplicar descuento");
}

let totalPagar = subtotal - descuento;

alert(
  "RESUMEN DE COMPRA\n" +
    "Artículos: " +
    totalUnidades +
    "\n" +
    "Subtotal: $" +
    subtotal +
    "\n" +
    "Descuento: $" +
    descuento +
    "\n" +
    "Total a pagar: $" +
    totalPagar,
);
