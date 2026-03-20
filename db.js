
const mysql = require("mysql2/promise");

// Criamos um pool de conexões (Padrão de mercado)
// O pool gerencia automaticamente a abertura e fechamento de conexões para você.
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "exmynode",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

/**
 * Função genérica para executar queries. 
 * Ela cuida da conexão e garante que os recursos sejam liberados.
 */
async function query(sql, params) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error("Erro na query MySQL:", error.message);
    throw error; // Repassa o erro para quem chamou a função tratar
  }
}

/**
 * Retorna todos os produtos
 */
async function selectProdutos() {
  return await query("SELECT * FROM produtos;");
}

/**
 * Busca um produto por ID (Exemplo de query com parâmetros seguros)
 */
async function selectProduto(id) {
  const rows = await query("SELECT * FROM produtos WHERE id = ?;", [id]);
  return rows[0]; // Retorna apenas o objeto do produto encontrado
}

/**
 * Insere um novo produto
 */
async function insertProduto(produto) {
  const sql = "INSERT INTO produtos (nome, preco) VALUES (?, ?);";
  const params = [produto.nome, produto.preco];
  return await query(sql, params);
}

// Exportamos as funções para serem usadas em outros arquivos
module.exports = {
  selectProdutos,
  selectProduto,
  insertProduto
};