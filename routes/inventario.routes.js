const express = require('express');
const router = express.Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

const TIPOS_PERMITIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

//  Obtener todos los objetos disponibles
router.get('/', (req, res) => {
    res.status(200).json(inventario);
});

// Agregar nuevo objeto al inventario
router.post('/', (req, res) => {
const { nombre, tipo, cantidad, valor } = req.body || {};
    // Validar campos obligatorios
    if (!nombre || !tipo || cantidad === undefined || valor === undefined) {
        return res.status(400).json({ 
            error: "Todos los campos (nombre, tipo, cantidad, valor) son obligatorios." 
        });
    }

    // Validar tipo permitido
    const tipoNormalizado = tipo.toUpperCase();
    if (!TIPOS_PERMITIDOS.includes(tipoNormalizado)) {
        return res.status(400).json({ 
            error: `Tipo inválido. Debe ser uno de: ${TIPOS_PERMITIDOS.join(', ')}` 
        });
    }

    // Validar cantidad mayor a cero
    if (typeof cantidad !== 'number' || cantidad <= 0) {
        return res.status(400).json({ 
            error: "La cantidad debe ser un número mayor a cero." 
        });
    }

    // Validar valor no negativo
    if (typeof valor !== 'number' || valor < 0) {
        return res.status(400).json({ 
            error: "El valor no puede ser negativo." 
        });
    }

    const nuevoId = inventario.length > 0 
        ? Math.max(...inventario.map(item => item.id)) + 1 
        : 1;

    const nuevoObjeto = {
        id: nuevoId,
        nombre: nombre.trim(),
        tipo: tipoNormalizado,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);

    res.status(201).json({
        mensaje: "Objeto agregado al inventario",
        objeto: nuevoObjeto
    });
});

router.patch('/:id/usar', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = inventario.findIndex(item => item.id === id);

    // Buscar el objeto por su ID
    if (indice === -1) {
        return res.status(404).json({ error: "Objeto no encontrado en el inventario." });
    }

    const objeto = inventario[indice];

    // si la cantidad el onketo es 0 no se puede ocupar
    if (objeto.cantidad <= 0) {
        return res.status(400).json({ error: "No quedan unidades disponibles de este objeto." });
    }

    // Restar una unidad a su cantidad
    objeto.cantidad -= 1;

    // Eliminar del inventario si cantidad == 0
    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.status(200).json({
            mensaje: `Usaste '${objeto.nombre}'. Su cantidad llegó a 0 y fue eliminado del inventario.`
        });
    }

    res.status(200).json({
        mensaje: `Usaste '${objeto.nombre}'.`,
        objeto
    });
});

module.exports = router;