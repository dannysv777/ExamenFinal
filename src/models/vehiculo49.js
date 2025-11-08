const conexion = require('./mysql');

const Vehiculo = {
  obtenerTodos: (callback) => {
    conexion.query('SELECT * FROM vehiculo49', callback);
  },

  insertar: (datos, callback) => {
    conexion.query('INSERT INTO vehiculo49 SET ?', datos, callback);
  },

  actualizar: (id, datos, callback) => {
    conexion.query('UPDATE vehiculo49 SET ? WHERE ID_VEHICULO_49 = ?', [datos, id], callback);
  },

  eliminar: (id, callback) => {
    conexion.query('DELETE FROM vehiculo49 WHERE ID_VEHICULO_49 = ?', [id], callback);
  }
};

module.exports = Vehiculo;
