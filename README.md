DevTask Tracker - Proyecto FullStack AEE
Este proyecto consiste en una aplicación de gestión de tareas técnicas (SPA) que conecta una interfaz dinámica en Vanilla JS con un servidor Node.js y una base de datos NoSQL en la nube.


Requisitos del Sistema
Node.js instalado (v14 o superior).

Cuenta activa en MongoDB Atlas con un Cluster configurado.

Navegador web moderno compatible con Fetch API.


Estructura del Proyecto
El repositorio se divide en dos directorios principales para separar las responsabilidades del sistema:


/backend: Contiene la lógica del servidor, modelos de datos y configuración de la API.


/frontend: Contiene la interfaz de usuario desarrollada con estándares web nativos.

Configuración e Instalación
1. Backend
Navegue a la carpeta del servidor e instale las dependencias necesarias:

Bash

cd backend
npm install
Debe crear un archivo .env en la raíz de la carpeta /backend para gestionar la conexión segura sin exponer credenciales en el código fuente:

Fragmento de código

MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/DevTaskDB
PORT=3000
2. Frontend
No requiere instalación de dependencias externas. Asegúrese de que la constante API_URL en el archivo de JavaScript apunte a la dirección del servidor (por defecto http://localhost:3000/api/tasks).

Ejecución de la Aplicación
Inicie el servidor desde la carpeta /backend:

Bash

node server.js
Abra el archivo frontend/index.html en un navegador web.

Funcionalidades Implementadas

Persistencia NoSQL: Implementación de un esquema Mongoose con validación de campos obligatorios (título) y valores por defecto (estado y fecha).



API REST: Endpoints para la obtención (GET), creación (POST) y eliminación (DELETE) de tareas.


Interfaz Dinámica: Uso de JavaScript asíncrono y manipulación del DOM para actualizar la vista sin recargar la página.



Seguridad: Gestión de conexión segura a la base de datos mediante variables de entorno.

Autor
Guillermo Flórez Benvenuty - Enero 2026