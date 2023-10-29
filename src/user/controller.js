const debug = require('debug')('app:module-user-controller');
const sqlite3 = require('sqlite3');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const createHttpError = require('http-errors');
const { Config } = require('../config/index');
const { Response } = require('../common/response');

//const db = new sqlite3.Database('database.sqlite');
const db = require('../config/database');
const secretKey = Config.secretKey;

module.exports.UserController = {
    registerUser: async (req, res) => {
        const { username, password } = req.body;
        // Verificar si el usuario ya existe
        db.query('SELECT * FROM users WHERE username = $1', [username], (err, row) => {
            if (err) {
                debug('Error en la base de datos:', err);
                return Response.error(res, new createHttpError(500,'Error en la base de datos'))
            }

            if (row.rowCount>0) {
                debug('El usuario ya existe:', err);
                return Response.error(res, new createHttpError(409,'El usuario ya existe'))
            }

            // Hashear la contraseña y guardar el usuario en la base de datos
            bcrypt.hash(password, 10, (err, hash) => {
                if (err) {
                    debug('Error al hashear la contraseña:', err);
                    return Response.error(res, new createHttpError(500,'Error al hashear la contraseña'))
                }

                db.query('INSERT INTO users (username, password) VALUES ($1, $2)', [username, hash], (err) => {
                    if (err) {
                        debug('Error al registrar el usuario:', err);
                        return Response.error(res, new createHttpError(500,'Error al registrar el usuario'))
                    }

                    debug('Usuario registrado con éxito');
                    Response.success(res,201,`Usuario registrado con éxito`);
                });
            });
        });
    },
    loginUser: async (req, res) => {
        const { username, password } = req.body;
        // Buscar el usuario en la base de datos
        db.query('SELECT * FROM users WHERE username = $1', [username], (err, row) => {
            if (err) {
                debug('Error en la base de datos:', err);
                return Response.error(res, new createHttpError(500,'Error en la base de datos'))
            }

            if (row.rowCount === 0) {
                debug('Credenciales inválidas - Usuario no existe', err);
                return Response.error(res, new createHttpError(409,'Credenciales inválidas'))
            }

            // Verificar la contraseña
            bcrypt.compare(password, row.rows[0].password, (err, result) => {
                if (err || !result) {
                    debug('Credenciales inválidas - Contraseña Invalida', err);
                    return Response.error(res, new createHttpError(409,'Credenciales inválidas'))
                }
                // Generar un token JWT
                const token = jwt.sign({ username: row.rows[0].username, id: row.rows[0].id }, secretKey, { expiresIn: '1h' });

                res.json({ token });
            });
        });
    }
}