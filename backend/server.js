const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Necesario para conectar con el frontend
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB Atlas [cite: 25, 26]
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("¡Conexión exitosa a MongoDB Atlas! 🚀"))
    .catch(err => console.error("Error de conexión:", err));

// Rutas [cite: 35]
app.use('/api/tasks', require('./routes/tasks'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));