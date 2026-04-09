const mysql = require('mysql2/promise');
const env = require('./env');


const pool = mysql.createPool(env.db);

// Testa a conexão ao iniciar
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conectado ao MySQL com sucesso');
    connection.release();
  } catch (error) {
    console.error('❌ Erro ao conectar ao MySQL:', error.message);
    process.exit(1);
  }
})();

module.exports = pool;