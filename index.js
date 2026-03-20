const { connect } = require("./db");

async function insertCustomer(aluno) {
  const conn = await connect();
  const sql = "INSERT INTO alunos(nome, sexo) VALUES (?,?);";
  const values = [aluno.nome, aluno.sexo];
  
  try {
    const [result] = await conn.query(sql, values);
    return result;
  } catch (err) {
    console.error("Erro na query:", err);
    throw err;
  }
}

// Testando a inserção
(async () => {
  const novoAluno = { nome: "Douglas", sexo: "M" };
  
  console.log("Inserindo aluno...");
  await insertCustomer(novoAluno);
  console.log("Pronto! Verifique seu banco de dados.");
})();