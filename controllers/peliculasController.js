//CONTROLLERS CONTIENE LAS FUNCIONES QUE SE EJECUTAN CUANDO LLEGA UNA PETICIÓN

const Pelicula = require('../models/pelicula')

/*
//listar películas
const listarPeliculas = (req, res) => {
    const peliculas = Pelicula.obtenerTodas();
    res.send(peliculas);
}

//consultar películas
const obtenerPelicula = (req, res) => {
    const pelicula = Pelicula.obtenerPorId(req.params.id);

    if (!pelicula) {
        return res.status(404).send('Película no encontrada');
    }

    res.send(pelicula);
};

//crear una película
const crearPelículas = (req, res) => {
    const pelicula = Pelicula.crear(req.body); //req.body recibimos los datos
    res.status(201).send(pelicula)
}

const modificarPeliculas = (req, res) => {
    const pelicula = Pelicula.modificar(req.params.id, req.body) 
    //req.params.id obtenemos el id desde la URL
    //req.body obtenemos los nuevos datos enviados desde Thunder Client
    if(!pelicula){
        return res.status(404).send('Película no encontrada')
    }
    res.send(pelicula)
}

const eliminarPeliculas = (req, res) => {
    const pelicula = Pelicula.eliminar(req.params.id)
    if(!pelicula){
        return res.status(400).send('Película no encontrada')
    }
    res.send(pelicula)
}
    */

// LISTAR TODAS LAS PELÍCULAS
const listarPeliculas = async (req, res) => { 
    //mongoDB necesita tiempo para responder, por eso las funcones son async
    try {
        const filtro = {};
        console.log(req.query);

        if (req.query.year) {
            filtro.year = Number(req.query.year); //recoge el año de la URL, Number convierte el texto a número, filtro.year estableme la condición de búsqueda
        }

        if (req.query.genre) {
            filtro.genre = req.query.genre;
        }
        //const peliculas = await Pelicula.find(filtro); 
        const peliculas = await Pelicula.find(filtro).sort({year: 1}); //filtramos y ordenamos por año
        //(filtro) devuelve las películas que cumplen las condiciones del filtro
        res.send(peliculas);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// CONSULTAR UNA PELÍCULA POR ID
const obtenerPelicula = async (req, res) => {
    try {
        const pelicula = await Pelicula.findById(req.params.id);

        if (!pelicula) {
            return res.status(404).send('Película no encontrada');
        }

        res.send(pelicula);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

const filtrarPorAnyo = async (req, res) => {
    try{
        const anyo = req.params.anyo;
        const pelicula = await Pelicula.find({year : anyo})
        res.json(pelicula)
    }catch(error){
        res.status(500).json({mensaje : error.message})
    }
}

//BUSCAR POR GÉNERO
const buscarPorGenero = async (req, res) => {
    try{
        const genero = req.params.genero;
        const pelicula = await Pelicula.find({
            genre: {$regex: genero, $options: 'i'} 
        })
        res.json(pelicula)
    }catch(error){
        res.status(500).json({mensaje : error.message})
    }
}




/*
const buscarPorGenero = (async (req, res) => {
    try{
        const genero = req.query.genero;
        const peliculas = await Pelicula.find({genre : genero});
        res.json(peliculas);
    }catch(error){
        res.status(500).json({mensaje: error.message})
    }
})  

En este caso, la consulta en router se haría así:
router.get('/genero', peliculasController.buscarporGenero)

Y accederíamos así:
GET http://localhost:3000/peliculas/genero?genre=Comedia
*/

const showCreateForm = (req, res) => {
    res.render('movies/crear-pelicula.njk'); //movies/crear-pelicula.njk es la ruta de la plantilla Nunjucks que se va a renderizar
}

// CREAR UNA PELÍCULA
const crearPeliculas = async (req, res) => { //try intenta ejecutar la operación
    try {
        const pelicula = await Pelicula.create(req.body);
        res.status(201).send(pelicula);
    } catch (error) {                       //catch captura el error si algo falla
        res.status(500).send(error.message); //500 indica un error interno del servidor
    }
};

// CREAR PELÍCULA DESDE LA WEB
const crearPeliculasWeb = async (req, res) => {
    try {
        await Pelicula.create(req.body);
        res.redirect('/peliculas/web'); //Esto hace que, después de guardar la película, el navegador vuelva al catálogo y puedas ver la película que acabas de añadir
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// MODIFICAR UNA PELÍCULA
const modificarPeliculas = async (req, res) => {
    try {
        const pelicula = await Pelicula.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!pelicula) {
            return res.status(404).send('Película no encontrada');
        }

        res.send(pelicula);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// ELIMINAR UNA PELÍCULA
const eliminarPeliculas = async (req, res) => {
    try {
        const pelicula = await Pelicula.findByIdAndDelete(req.params.id);

        if (!pelicula) {
            return res.status(404).send('Película no encontrada');
        }

        res.send(pelicula);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

//MOSTRAR CATÁLOGO WEB

// MOSTRAR CATÁLOGO WEB
const mostrarPeliculasWeb = async (req, res) => {
    try {
        const peliculas = await Pelicula.find().sort({ year: 1 });

        res.render('movies/peliculas.njk', { peliculas });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// EXPORTAMOS LAS FUNCIONES
module.exports = { //esto permite que otros archivos puedan importar estas funciones
    listarPeliculas,
    obtenerPelicula,
    buscarPorGenero,
    filtrarPorAnyo,
    crearPeliculas,
    crearPeliculasWeb,
    modificarPeliculas,
    eliminarPeliculas,
    showCreateForm,
    mostrarPeliculasWeb
}