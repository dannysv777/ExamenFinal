const mysql = require('mysql2');

const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '12345',
  database: 'vehiculosdb'
});

conexion.connect((err) => {
  if (err) {
    console.error(' Error al conectar con la BD:', err);
    return;
  }
  console.log(' Conectado a la base de datos MySQL.');
});

module.exports = conexion;
