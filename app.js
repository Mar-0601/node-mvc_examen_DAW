const express = require('express');
const app = express();
require('dotenv').config();
const nunjucks = require('nunjucks');
const peliculasRoutes = require('./routes/peliculas') //importamos las rutas
const conectarDB = require('./config/db')

nunjucks.configure('views', {
    autoescape: true,
    express: app
});

app.use(express.json())
app.use(express.urlencoded({ extended: true })); //para poder recibir datos de formularios. Los formularios HTML tradicionales envían datos en formato URL-encoded, por lo que necesitamos este middleware para poder parsearlos y acceder a ellos en req.body. Podremos acceer a ellos así: req.body, req.body,year, etc.
app.use(express.static('views/movies')); //static permite que el navegador acceda directamente a los archivos dentro de esa carpeta

//Rutas
app.use('/peliculas', peliculasRoutes)


/*
app.get('/salut', (req, res) => {
    res.send("Hola! Has arribat a salut!")
});

app.get('/contactes', (req, res) => {
    res.send("Llista de contactes")
})

app.get('/peliculas/:id', (req, res) => {
    res.send("La pel·lícula sol·licitada és la número: " + req.params.id)
    //req.prams -> parámetros de ruta
    //req.query -> parámetros de consulta /peliculas?genero=accion
})

app.get('/buscar', (req, res) => {
    const genero = req.query.genero;
    const titulo = req.query.titulo;
    const year = req.query.year;

    res.send(
        'Género: ' + genero +
        '<br>Título: ' + titulo +
        '<br>Año: ' + year
    )
})

app.post('/peliculas', (req, res) => {
    const pelicula = req.body;
    
    res.send(pelicula);
});

app.patch('/peliculas/:id', (req, res) => {
    const pelicula = req.body;
    res.send(pelicula);
});

app.delete('/peliculas/:id', (req, res) => {
    res.send('Eliminar película');
});
*/

const iniciarServidor = async () => {
    await conectarDB(); //primero ejecuta mongo y después arranca el servidor
    app.listen(process.env.PORT, '0.0.0.0', () => {
    console.log(`Servidor escoltant al port ${process.env.PORT}`);
});
}

iniciarServidor();




