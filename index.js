//Extrae express y lo asigna a la constante express
import express from 'express';

//Proteccion CSRF
import csrf from 'csurf';
import cookieParser from 'cookie-parser';

//importamos el archivo routes y como estamos creando el archivo si necesita su extension (js en este caso)
import usuarioRoutes from './routes/usuarioRoutes.js';
import propiedadesRoutes from './routes/propiedadesRoutes.js';

import db from './config/db.js';

//Crear la app
const app = express();

//Habilitar lectura de datos de formularios
app.use(express.urlencoded({extended: true}));

//Habilitar Cookie Parser
app.use( cookieParser() );

//Habilitar CSRF
app.use( csrf({cookie: true}) );

//Conexion a la base de datos
try {
    await db.authenticate();
    db.sync();
    console.log('Conexion correcta a la base de datos');
} catch (error) {
    console.log(error);
}

//Habilitar pug
app.set('view engine', 'pug');
// en la carpeta views se van a encontrar los archivos para que los renderice y trate como template engine de pug
app.set('views', './views');

//Carpeta Publica
app.use( express.static('public'));

//Routing
app.use('/auth', usuarioRoutes);
app.use('/', propiedadesRoutes);

//Definir un puerto y arrancar el proyecto
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`El servidor esta funcionando en el puerto ${port}`)
});