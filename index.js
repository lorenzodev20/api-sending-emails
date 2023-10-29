const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
const debug = require('debug')('app:main');

const { Config } = require('./src/config/index');
const { EmailApi } = require('./src/email/index');
const { UserApi } = require("./src/user");

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Backend Emails</title>
  </head>
  <body>
      <h1>Hola, soy el backend de lorenzodev</h1>
  </body>
  </html>`);
});

app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to Api' });
});

EmailApi(app);
UserApi(app);

const PORT = Config.port || 3000;

app.listen(PORT, () => {
  debug(`Servidor escuchando en el puerto ${PORT}`);
});
