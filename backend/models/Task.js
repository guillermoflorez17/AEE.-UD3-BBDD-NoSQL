const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    titulo: { type: String, required: true }, // Obligatorio
    tecnologia: String,
    estado: { type: String, default: 'pending' },
    fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Task', TaskSchema);