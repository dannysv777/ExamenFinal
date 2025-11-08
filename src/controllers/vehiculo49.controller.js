const Vehiculo = require('../models/vehiculo49');

// Mostrar todos los vehículos
exports.listar = (req, res) => {
  Vehiculo.obtenerTodos((err, resultados) => {
    if (err) throw err;
    res.render('show49', { vehiculos: resultados });
  });
};

// Guardar vehículo nuevo
exports.guardar = (req, res) => {
  const datos = {
    MARCA_49: req.body.marca,
    MODELO_49: req.body.modelo,
    PRECIO_49: req.body.precio,
    CANTIDAD_49: req.body.cantidad
  };
  Vehiculo.insertar(datos, (err) => {
    if (err) throw err;
    res.redirect('/');
  });
};

// Eliminar vehículo
exports.eliminar = (req, res) => {
  Vehiculo.eliminar(req.params.id, (err) => {
    if (err) throw err;
    res.redirect('/');
  });
};
