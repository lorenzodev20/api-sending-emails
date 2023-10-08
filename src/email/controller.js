const debug = require('debug')('app:module-email-controller');
const nodemailer = require('nodemailer');
const { Response } = require('../common/response');
const createHttpError = require('http-errors');
const { Config } = require('../config/index');
const { EmailUitls } = require('./utils');

module.exports.EmailController = {
    sendEmail: async (req, res) => {
        try {
            const { nombre, correo, mensaje } = req.body;

            const { rps, msg } = EmailUitls.emailValidate(correo);

            if (!rps) {
                throw new Error(msg)
            }

            const transporter = nodemailer.createTransport({
                service: Config.emailServiceName,
                auth: {
                    user: Config.emailUser,
                    pass: Config.emailPassword
                }
            });

            const mailOptions = {
                from: Config.emailFrom,
                to: Config.emailTo,
                subject: `Nuevo mensaje de ${nombre}`,
                text: `Correo de: ${correo}\n\nMensaje: ${mensaje}`
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    debug('Error al enviar el correo electrónico:', error);
                    Response.error(res, new createHttpError(400,'Error al enviar el correo electrónico'))
                } else {
                    debug('Correo electrónico enviado con éxito:', info.response);
                    Response.success(res,200,`Correo electrónico enviado con éxito`);
                }
            });
        } catch (error) {

            debug(error);
            if (!(error instanceof Error)) {
                error = new Error(error);
            }
            Response.error(res, { statusCode:400, message: error.message });
        }
    }
}