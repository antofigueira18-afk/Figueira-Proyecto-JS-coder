const productos = [
  "chomba jairo",
  "musculosa frevik",
  "buzo wildwater",
  "pantalon vivor",
  "bermuda lion",
];

let stocks = [6, 10, 2, 5, 0];

productos.push("gorra heineken", "gorra broker");
stocks.push(8, 12);

let productoEliminado = productos.pop();
stocks.pop();

console.log("Se ha eliminado el elemento: " + productoEliminado);

productos.unshift("camisa snorx", "camisa boxy fire");
stocks.unshift(15, 20);

productos.shift();
stocks.shift();

productos.splice(4, 1, "pantalon wide");

console.log(stocks);

function mostrarProductos() {
  for (const producto of productos) {
    console.log("Producto: " + producto);
  }
}

mostrarProductos();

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
  let indiceProducto = productos.indexOf(compra);
  let productoExiste = productos.includes(compra);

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
