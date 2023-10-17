const debug = require('debug')('app:module-user-controller');
const sqlite3 = require('sqlite3');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const createHttpError = require('http-errors');
const {Config} = require('../config/index');

const db = new sqlite3.Database('database.sqlite');
const secretKey = Config.secretKey;

module.exports.UserController = {
    registerUser: async (req, res) => {
        const {username, password} = req.body;
        // Verificar si el usuario ya existe
        db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
            if (err) {
                return res.status(500).json({error: 'Error en la base de datos'});
            }

            if (row) {
                return res.status(400).json({error: 'El usuario ya existe'});
            }

            // Hashear la contraseña y guardar el usuario en la base de datos
            bcrypt.hash(password, 10, (err, hash) => {
                if (err) {
                    return res.status(500).json({error: 'Error al hashear la contraseña'});
                }

                db.run('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash], (err) => {
                    if (err) {
                        return res.status(500).json({error: 'Error al registrar el usuario'});
                    }

                    res.json({message: 'Usuario registrado con éxito'});
                });
            });
        });
    },
    loginUser: async (req, res) => {
        const {username, password} = req.body;
        // Buscar el usuario en la base de datos
        db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
            if (err) {
                return res.status(500).json({error: 'Error en la base de datos'});
            }

            if (!row) {
                return res.status(401).json({error: 'Credenciales inválidas'});
            }

            // Verificar la contraseña
            bcrypt.compare(password, row.password, (err, result) => {
                if (err || !result) {
                    return res.status(401).json({error: 'Credenciales inválidas'});
                }
                console.log({username: row.username, id: row.id, secretKey})
                // Generar un token JWT
                const token = jwt.sign({username: row.username, id: row.id}, secretKey, {expiresIn: '1h'});

                res.json({token});
            });
        });
    }
}