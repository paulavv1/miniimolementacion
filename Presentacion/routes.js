const express = require('express');
const router = express.Router();
const calcularPrecio = require('../logica/calcularPrecio');
const productosDB = require('../datos/productosDB');

// Página principal
router.get('/', (req, res) => {
  res.send(`
    <h1>Sistema de Productos</h1>
    <form method="POST" action="/agregar">
      <label>Nombre del producto:</label><br>
      <input type="text" name="nombre" required><br><br>

      <label>Precio:</label><br>
      <input type="number" name="precio" step="0.01" required><br><br>

      <button type="submit">Guardar</button>
    </form>

    <hr>
    <h2>Productos guardados</h2>

    <ul>
      ${productosDB.getProductos().map(p => `
        <li>${p.nombre} — Subtotal: $${p.subtotal.toFixed(2)} — Total IVA: $${p.total.toFixed(2)}</li>
      `).join('')}
    </ul>
  `);
});

// Recibe datos del formulario
router.post('/agregar', (req, res) => {
  const nombre = req.body.nombre;
  const precio = parseFloat(req.body.precio);

  // Procesa lógica
  const resultado = calcularPrecio(precio);

  // Guarda en array
  productosDB.agregarProducto({
    nombre,
    subtotal: resultado.subtotal,
    total: resultado.total
  });

  res.redirect('/');
});

module.exports = router;
