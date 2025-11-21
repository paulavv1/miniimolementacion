module.exports = function calcularPrecio(precio) {
  const IVA = 0.12;
  const subtotal = precio;
  const total = subtotal + subtotal * IVA;

  return {
    subtotal,
    total
  };
};
