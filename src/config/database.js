const { Client } = require('pg');
const debug = require('debug')('app:config-database');
const { Config } = require('./index');

// Configura la conexión a tu base de datos PostgreSQL
const client = new Client({
  user: Config.db.user,
  host: Config.db.host,
  database: Config.db.database,
  password: Config.db.password,
  port: Config.db.port,
});

// Conecta a la base de datos
client.connect()
  .then(() => {
    debug('Conexión exitosa a la base de datos');
  })
  .catch(err => {
    debug('Error al conectar a la base de datos', err);
  });

  module.exports = client;
