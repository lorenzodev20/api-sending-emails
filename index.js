const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
const debug = require('debug')('app:main');

const { Config } = require('./src/config/index');
const { EmailApi } = require('./src/email/index');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hola ¿que haces?' });
});

EmailApi(app);

const PORT = Config.port || 3000;

app.listen(PORT, () => {
  debug(`Servidor escuchando en el puerto ${PORT}`);
});
