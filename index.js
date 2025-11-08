import express from 'express';
import mysql from 'mysql2';

const app = express();
const port = 3000;

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '12345',
  database: 'vehiculosdb'
});

connection.connect((err) => {
  if (err) {
    console.error(' Error al conectar con MySQL:', err);
    return;
  }
  console.log(' Conectado a la base de datos MySQL.');
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente 🚗');
});

app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});
