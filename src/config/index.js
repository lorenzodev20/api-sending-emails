// NPM JS -> DotEnv
require('dotenv').config();

module.exports.Config = {
    port: process.env.PORT,
    emailServiceName: process.env.EMAIL_SERVICE_NAME,
    emailUser: process.env.EMAIL_USER,
    emailPassword: process.env.EMAIL_PASSWORD,
    emailFrom: process.env.EMAIL_FROM,
    emailTo: process.env.EMAIL_TO,
    secretKey: process.env.SECRET_KEY,
}