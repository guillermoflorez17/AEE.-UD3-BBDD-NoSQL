const API_URL = 'http://localhost:3000/api/tasks';

// Cargar y pintar tareas dinámicamente [cite: 47]
async function cargarTareas() {
    const res = await fetch(API_URL);
    const tareas = await res.json();
    const lista = document.getElementById('taskList');
    lista.innerHTML = '';

    tareas.forEach(t => {
        const li = document.createElement('li'); // Manipulación DOM nativa [cite: 46]
        li.innerHTML = `
            <strong>${t.titulo}</strong> - ${t.tecnologia} 
            <button onclick="borrar('${t._id}')">Eliminar</button>
        `;
        lista.appendChild(li);
    });
}

// Crear tarea [cite: 48]
document.getElementById('taskForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value;
    const tecnologia = document.getElementById('tecnologia').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, tecnologia })
    });

    e.target.reset();
    cargarTareas(); // Actualizar interfaz sin recargar [cite: 22]
});

// Borrar tarea [cite: 37]
async function borrar(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    cargarTareas();
}

cargarTareas();