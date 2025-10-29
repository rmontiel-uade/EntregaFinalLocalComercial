// PROMO 1: 50% en el segundo producto
function calcularPromo1() {
  const select = document.getElementById("producto1");
  const cantidad = parseInt(document.getElementById("cantidad1").value);
  const precio = parseInt(select.options[select.selectedIndex].getAttribute("data-precio"));

  const totalSinDescuento = precio * cantidad;

  let descuento = 0;
  if (cantidad >= 2) {
    const cantidadConDescuento = Math.floor(cantidad / 2);
    descuento = (precio * 0.5) * cantidadConDescuento;
  }

  const totalFinal = totalSinDescuento - descuento;

  document.getElementById("sinDescuento1").textContent = totalSinDescuento;
  document.getElementById("descuento1").textContent = descuento;
  document.getElementById("totalFinal1").textContent = totalFinal;
}

// PROMO 2: 3x2
function calcularPromo2() {
  const select = document.getElementById("producto2");
  const cantidad = parseInt(document.getElementById("cantidad2").value);
  const precio = parseInt(select.options[select.selectedIndex].getAttribute("data-precio"));

  const totalSinDescuento = precio * cantidad;

  let gruposDeTres = Math.floor(cantidad / 3);
  let descuento = gruposDeTres * precio;

  const totalFinal = totalSinDescuento - descuento;

  document.getElementById("sinDescuento2").textContent = totalSinDescuento;
  document.getElementById("descuento2").textContent = descuento;
  document.getElementById("totalFinal2").textContent = totalFinal;
}

// PROMO 3: 10% OFF si supera $30.000
function calcularPromo3() {
  const select = document.getElementById("producto3");
  const cantidad = parseInt(document.getElementById("cantidad3").value);
  const precio = parseInt(select.options[select.selectedIndex].getAttribute("data-precio"));

  const totalSinDescuento = precio * cantidad;

  let descuento = 0;
  if (totalSinDescuento > 30000) {
    descuento = totalSinDescuento * 0.10;
  }

  const totalFinal = totalSinDescuento - descuento;

  document.getElementById("sinDescuento3").textContent = totalSinDescuento;
  document.getElementById("descuento3").textContent = descuento;
  document.getElementById("totalFinal3").textContent = totalFinal;
}