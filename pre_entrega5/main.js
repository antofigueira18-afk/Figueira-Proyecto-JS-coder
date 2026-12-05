class Producto {
  constructor(id, nombre, precio, stock) {
    this.id = id,
    this.nombre = nombre,
    this.precio = precio,
    this.stock = stock
  }

  vender(cantidad) {
    this.stock = this.stock - cantidad;
  }
}

const camisaBoxyFire = new Producto(1212, "Camisa Boxy Fire", 33000, 3)
const chombaJairo = new Producto(1213, "Chomba Jairo", 25000, 7)
const musculosaFrevik = new Producto(1214, "Músculosa Frevik", 15000, 15)
const buzoWildwater = new Producto(1215, "Buzo Wildwater", 40000, 0)
const pantalonWide = new Producto(1216, "Pantalón Wide", 60000, 5)
const bermudaLion = new Producto(1217, "Bermuda Lion", 35000, 18)
const gorraHeineken = new Producto(1218, "Gorra Heineken", 20000, 21)

camisaBoxyFire.vender(2)

console.log(camisaBoxyFire.stock)

const productos = [
  camisaBoxyFire,
  chombaJairo,
  musculosaFrevik,
  buzoWildwater,
  pantalonWide,
  bermudaLion,
  gorraHeineken
];

function mostrarProductos() {
  for (const producto of productos) {
  console.log("Detalles del producto: " + producto.nombre + " | Precio: $" + producto.precio);
}
}

mostrarProductos();

function encontrarProducto(nombreBuscado) {
  for (const producto of productos) {
    if (producto.nombre === nombreBuscado) {
      return producto;
    }
  }
}

let precio;
let continuarComprando = "si";
let totalUnidades = 0;
let subtotal = 0;
let descuento = 0;

function calcularSubtotal(precio, cantidad) {
  return precio * cantidad;
}

function actualizarStock(stockActual, cantidad) {
  return stockActual - cantidad;
}

const calcularDescuento = (subtotal) => (subtotal * 20) / 100;

while (continuarComprando === "si") {
  let compra = prompt("Ingrese su producto").toLowerCase();
  let productoEncontrado = encontrarProducto(compra);

  switch (compra) {
    case "camisa boxy fire":
      precio = 33000;
      alert("Seleccionaste Camisa Boxy Fire. Precio: $" + precio);
      break;
    case "chomba jairo":
      precio = 25000;
      alert("Seleccionaste Chomba Jairo. Precio: $" + precio);
      break;
    case "musculosa frevik":
      precio = 15000;
      alert("Seleccionaste Musculosa Frevik. Precio: $" + precio);
      break;
    case "buzo wildwater":
      precio = 40000;
      alert("Seleccionaste Buzo Wildwater. Precio: $" + precio);
      break;
    case "pantalon wide":
      precio = 60000;
      alert("Seleccionaste Pantalon Wide. Precio: $" + precio);
      break;
    case "bermuda lion":
      precio = 35000;
      alert("Seleccionaste Bermuda Lion. Precio: $" + precio);
      break;
    case "gorra heineken":
      precio = 20000;
      alert("Seleccionaste Gorra Heineken. Precio: $" + precio);
      break;
    default:
      console.log("El producto ingresado no existe");
  }

  if (productoExiste && stocks[indiceProducto] > 0) {
    let cantidad = Number(prompt("¿Cuántas unidades desea comprar?"));
    if (cantidad > 0 && cantidad <= stocks[indiceProducto]) {
      console.log("Producto agregado");
      totalUnidades = totalUnidades + cantidad;
      subtotal = subtotal + calcularSubtotal(precio, cantidad);
      stocks[indiceProducto] = actualizarStock(
        stocks[indiceProducto],
        cantidad,
      );
    } else {
      console.log(
        "Stock insuficiente. Unidades disponibles: " + stocks[indiceProducto],
      );
    }
  } else if (productoExiste) {
    console.log("Producto agotado");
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
