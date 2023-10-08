const express = require('express');
const { EmailController } = require('./controller')

const router = express.Router()

module.exports.EmailApi = (app) => {
    router.post('/send', EmailController.sendEmail)
    app.use('/api/email', router);
}