const dotenv = require('dotenv');

dotenv.config();

const requiredEnv = ['MYSQLHOST', 'MYSQLUSER ', 'MYSQLPASSWORD ', 'MYSQL_DATABASE ', 'MYSQLPORT '];
for (const env of requiredEnv) {
  if (typeof(process.env[env]) === 'undefined') {
    throw new Error(`Variável de ambiente ${env} não definida`);
  }
}

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  }
};