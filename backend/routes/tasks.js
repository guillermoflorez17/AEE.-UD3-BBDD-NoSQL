const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks: Obtener todas las tareas [cite: 36]
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/tasks: Guardar nueva tarea [cite: 36]
router.post('/', async (req, res) => {
    try {
        const newTask = new Task(req.body);
        const savedTask = await newTask.save();
        res.status(201).json(savedTask); // Código 201: Creado 
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE /api/tasks/:id: Eliminar tarea [cite: 37]
router.delete('/:id', async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Tarea eliminada con éxito" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;