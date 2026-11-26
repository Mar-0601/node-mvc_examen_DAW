const mongoose = require('mongoose');
//Definimos la estructura de una película
const peliculaSchema = new mongoose.Schema({ //creamos el esquema
    title: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    genre: {
    type: String,
    required: true
}
})

const Pelicula = mongoose.model('Pelicula', peliculaSchema);
/*
// Obtener todas las películas
const obtenerTodas = () => {
    return peliculas;
};

const obtenerPorId = (id) => {
    return peliculas.find(pelicula => pelicula.id === Number(id));
}

const crear = (datos) => { //recibe los datos de la nueva película
    const nuevaPelicula = {
        id:peliculas.length + 1, //calculamos un id
        ...datos  // copiamos dentro del objeto recibido
    }
    peliculas.push(nuevaPelicula); //añadimos la pelicula al array
    return nuevaPelicula; //devolvemos la película que acabamos de crear
}

const modificar = (id, datos) => {
    const pelicula = peliculas.find(pelicula => pelicula.id === Number(id)) //buscamos la pelicula
    if(!pelicula){
        return null;
    }
    Object.assign(pelicula, datos) //modificamos los datos
    return pelicula
}

const eliminar = (id) => {
    const indice = peliculas.findIndex(
        pelicula => pelicula.id === Number(id) //busca la posición que ocupa la película dentro del array
    )
    if(indice === -1){
        return null
    }
    return peliculas.splice(indice, 1)[0] //splice() elimina elementos del array, 1 indica que eliminamos un único elemento, [0] devuelve la película eliminada
}

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    modificar,
    eliminar
};
*/
module.exports = Pelicula;