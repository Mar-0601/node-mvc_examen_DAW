//ROUTES DEFINE LAS URL Y LOS MÉTODOS HTTP QUE RECIBE NUESTRA APP

const express = require('express');
const router = express.Router(); //crea un sistema de rutas independientes de la app principal
const peliculasController = require('../controllers/peliculasController');

/*router.get('/', (req, res) => { //define una ruta GET dentro de este archivo
    res.send('Aquí mostraremos las películas');
})*/

router.get('/crear', peliculasController.showCreateForm); //ruta para mostrar el formulario de creación de película

router.get('/', peliculasController.listarPeliculas);
router.get('/web', peliculasController.mostrarPeliculasWeb);
router.get('/anyo/:anyo', peliculasController.filtrarPorAnyo);
router.get('/genero/:genero', peliculasController.buscarPorGenero);
router.get('/:id', peliculasController.obtenerPelicula);

/*router.post('/', (req, res) => {
    const pelicula = req.body;
    res.send(pelicula)
})*/

router.post('/', peliculasController.crearPeliculas); //crea películas desde Thunder Client o una petición API
router.post('/web', peliculasController.crearPeliculasWeb); //crea películas desde nuestro formulario HTML

/*router.patch('/', (req, res) => {
    res.send('Modificar pel·lícula')
})*/
router.patch('/:id', peliculasController.modificarPeliculas);

/*router.delete('/', (req, res) => {
    res.send('Eliminar pel·lícula')
})*/

router.delete('/:id', peliculasController.eliminarPeliculas);
module.exports = router; //permite que otro archivo pueda importar y utilizar estas rutas