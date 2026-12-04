import express from "express";
import { formularioLogin, autenticar, formularioRegistro, registrar, confirmar, formularioOlvidePassword, resetPassword, comprobarToken, nuevoPassword } from '../controllers/usuarioController.js';

const router = express.Router();

router.get('/login', formularioLogin);
router.post('/login', autenticar);

router.get('/registro', formularioRegistro);
router.post('/registro', registrar);

router.get('/confirmar/:token', confirmar);

router.get('/olvide-password', formularioOlvidePassword);
router.post('/olvide-password', resetPassword);

//Almacena el nuevo password
router.get('/olvide-password/:token', comprobarToken);
router.post('/olvide-password/:token', nuevoPassword);


//Agupacion de varios metodos que comparten la misma ruta
// router.route('/')
//     .get(function(req, res) {
//         res.send('Hola mundo desde express')
//     })
//     .post(function(req, res) {
//         res.json({msg: 'Respuesta de tipo post'})
//     });

export default router;