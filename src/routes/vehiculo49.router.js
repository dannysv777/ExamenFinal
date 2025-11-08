const express = require('express');
const router = express.Router();
const vehiculoController = require('../controllers/vehiculo49.controller');

// Rutas CRUD
router.get('/', vehiculoController.listar);
router.post('/agregar', vehiculoController.guardar);
router.get('/eliminar/:id', vehiculoController.eliminar);

module.exports = router;
