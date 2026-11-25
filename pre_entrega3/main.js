let stockChombaJairo = 6;
let stockMusculosaFrevik = 10;
let stockBuzoWildwater = 2;
let stockPantalonVivor = 5;
let stockBermudaLion = 0;

let precio;
let stock;
let continuarComprando = "si";
let totalUnidades = 0;
let subtotal = 0;
let descuento = 0;
let productoEncontrado;

function calcularSubtotal(precio, cantidad) {
  return precio * cantidad;
}

function actualizarStock(stockActual, cantidad) {
  return stockActual - cantidad;
}

const calcularDescuento = (subtotal) => (subtotal * 20) / 100;

while (continuarComprando === "si") {
  let compra = prompt("Ingrese su producto").toLowerCase();
  stock = 0;
  productoEncontrado = true;

  switch (compra) {
    case "chomba jairo":
      precio = 25000;
      stock = stockChombaJairo;
      alert("Seleccionaste Chomba Jairo. Precio: $" + precio);
      break;
    case "musculosa frevik":
      precio = 15000;
      stock = stockMusculosaFrevik;
      alert("Seleccionaste Musculosa Frevik. Precio: $" + precio);
      break;
    case "buzo wildwater":
      precio = 40000;
      stock = stockBuzoWildwater;
      alert("Seleccionaste Buzo Wildwater. Precio: $" + precio);
      break;
    case "pantalon vivor":
      precio = 60000;
      stock = stockPantalonVivor;
      alert("Seleccionaste Pantalon Vivor. Precio: $" + precio);
      break;
    case "bermuda lion":
      precio = 35000;
      stock = stockBermudaLion;
      alert("Seleccionaste Bermuda Lion. Precio: $" + precio);
      break;
    default:
      productoEncontrado = false;
      console.log("El producto ingresado no existe");
  }

  if (productoEncontrado && stock > 0) {
    let cantidad = Number(prompt("¿Cuántas unidades desea comprar?"));
    if (cantidad > 0 && cantidad <= stock) {
      console.log("Producto agregado");
      totalUnidades = totalUnidades + cantidad;
      subtotal = subtotal + calcularSubtotal(precio, cantidad);
      switch (compra) {
        case "chomba jairo":
          stockChombaJairo = actualizarStock(stockChombaJairo, cantidad);
          break;

        case "musculosa frevik":
          stockMusculosaFrevik = actualizarStock(
            stockMusculosaFrevik,
            cantidad,
          );
          break;

        case "buzo wildwater":
          stockBuzoWildwater = actualizarStock(stockBuzoWildwater, cantidad);
          break;

        case "pantalon vivor":
          stockPantalonVivor = actualizarStock(stockPantalonVivor, cantidad);
          break;

        case "bermuda lion":
          stockBermudaLion = actualizarStock(stockBermudaLion, cantidad);
          break;
      }
    } else {
      console.log("Stock insuficiente. Unidades disponibles: " + stock);
    }
  } else if (productoEncontrado) {
    console.log("Producto agotado");
  }

  continuarComprando = prompt("¿Desea agregar otro producto? (si/no)").toLowerCase();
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
