const express = require('express');
const inventarioRouter = require('./routes/inventario.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Conectar las rutas del inventario
app.use('/api/inventario', inventarioRouter);

// Ruta base de comprobación
app.get('/', (req, res) => {
    res.send('API de Inventario del Aventurero funcionando correctamente.');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});