const express = require('express');
const { UserController } = require('./controller')

const router = express.Router()

module.exports.UserApi = (app) => {
    router.post('/register', UserController.registerUser)
    router.post('/login', UserController.loginUser)
    app.use('/api/user', router);
}