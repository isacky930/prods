const mysql = require("mysql2/promise");

async function connect() {
  // Se já existir um pool global, não cria outro
  if (global.connection && global.connection.state !== 'disconnected') {
    return global.connection;
  }

  // Substitua as credenciais pelas do seu banco
  const connection = await mysql.createPool({
    host: "localhost",
    user: "root",
    password: "sua_senha_aqui",
    database: "seu_banco_de_dados",
    waitForConnections: true,
    connectionLimit: 10, // Máximo de 10 pessoas conectadas ao mesmo tempo
    queueLimit: 0
  });

  global.connection = connection;
  return connection;
}

module.exports = { connect };