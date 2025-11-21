let productos = [];

module.exports = {
  agregarProducto(producto) {
    productos.push(producto);
  },
  getProductos() {
    return productos;
  }
};
