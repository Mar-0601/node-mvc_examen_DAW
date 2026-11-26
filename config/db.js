const mongoose = require('mongoose'); //importamos la librería que acabamos de instalar

// Función para conectar con MongoDB
const conectarDB = async () => {
    try {
        //Docker Compose le proporcionará a Node.js la dirección de MongoDB mediante la variable MONGODB_URI
        await mongoose.connect(process.env.MONGODB_URI); //establecemos conexión con MongoDB
        //127.0.0.1 indica que mongoDB está en nuestro propio ordenador
        //27017 es el puerto que tenemos publicado en docker
        //node_mvc es el nombre de la base de datos que utilizaremos, mongoDB la creará al guardar el primer docu

        console.log('Conectado a MongoDB correctamente');
    } catch (error) {
        console.error('Error al conectar con MongoDB:', error.message);
        process.exit(1);
    }
};

// Exportamos la función
module.exports = conectarDB; //para poder utilizar esta función desde app.js