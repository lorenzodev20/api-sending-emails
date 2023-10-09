const debug = require('debug')('app:module-email-controller');
const nodemailer = require('nodemailer');
const { Response } = require('../common/response');
const createHttpError = require('http-errors');
const { Config } = require('../config/index');
const { EmailUtils } = require('./utils');

module.exports.EmailController = {
    sendEmail: async (req, res) => {
        try {
            const { name, email, message } = req.body;

            const { rps, msg } = EmailUtils.emailValidate(email);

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
                subject: `Nuevo mensaje de ${name}`,
                text: `Correo de: ${email}\n\nMensaje: ${message}`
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