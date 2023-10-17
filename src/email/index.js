const express = require('express');
const { EmailController } = require('./controller')
const verifyToken = require('../middleware/verifyTokenApi');

const router = express.Router()

module.exports.EmailApi = (app) => {
    router.post('/send', verifyToken, EmailController.sendEmail)
    app.use('/api/email', router);
}