/**
 * API Backend para el examen de Frontend - Carrito de compras
 * Este servidor ya está implementado. Los alumnos NO deben modificar este código.
 * Solo deben consumir la API desde el frontend con fetch().
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// CORS habilitado para que el frontend (origen distinto o file://) pueda consumir la API
app.use(cors());

// Ruta GET que devuelve el listado de productos (misma estructura que antes tenía productos.json)
app.get('/api/productos', (req, res) => {
  const rutaProductos = path.join(__dirname, 'data', 'productos.json');
  try {
    const datos = fs.readFileSync(rutaProductos, 'utf-8');
    const json = JSON.parse(datos);
    res.json(json);
  } catch (err) {
    console.error('Error leyendo productos:', err);
    res.status(500).json({ error: 'Error al cargar productos' });
  }
});

// Health check opcional para verificar que el servidor está arriba
app.get('/api/health', (req, res) => {
  res.json({ ok: true, mensaje: 'API de productos funcionando' });
});

app.listen(PORT, () => {
  console.log(`API de productos escuchando en http://localhost:${PORT}`);
  console.log(`  GET http://localhost:${PORT}/api/productos  → listado de productos`);
});
