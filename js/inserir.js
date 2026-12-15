const conectar = require("./db");

async function inserirUsuario(nome, cpf, email, telefone, nivelAcesso, senha) {
    let conexao;
    try {
        if (!nome || !cpf || !email || !telefone || !nivelAcesso || !senha) {
            throw new Error("Todos os campos são obrigatórios: nome, cpf, email, telefone, nivelAcesso, senha");
        }
        conexao = await conectar();
        const sql = `
            INSERT INTO usuarios (nome_completo, cpf, email, telefone, nivel_acesso, senha)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const valores = [ nome, cpf, email, Number(telefone), nivelAcesso, senha];
        const [resultado] = await conexao.execute(sql, valores);
        
        console.log("Usuário cadastrado com sucesso!");
        console.log("ID do usuário gerado:", resultado.insertId);
        return resultado.insertId;
    } catch (erro) {
        console.error("Erro ao inserir usuário:", erro.message);
    } finally {
        if (conexao) {
            await conexao.end();
        }
    }
}

async function inserirVeiculo(placa, modelo, ano, cor, cliente_id) {
    let conexao;
    try {
        if (!placa || !modelo || !ano || !cor || !cliente_id) {
            throw new Error("Todos os campos são obrigatórios: placa, modelo, ano, cor, cliente_id");
        }
        conexao = await conectar();
        const sql = `
            INSERT INTO veiculos (placa, modelo, ano, cor, cliente_id)
            VALUES (?, ?, ?, ?, ?)
        `;
        const valores = [placa, modelo, Number(ano), cor, Number(cliente_id)];
        const [resultado] = await conexao.execute(sql, valores);
        
        console.log("Veículo cadastrado com sucesso!");
        console.log("ID do veículo gerado:", resultado.insertId);
    } catch (erro) {
        console.error("Erro ao inserir veículo:", erro.message);
    } finally {
        if (conexao) {
            await conexao.end();
        }
    }
}
module.exports = { inserirUsuario, inserirVeiculo };

/*const [placa, modelo, ano, cor, cliente_id] = process.argv.slice(2);
if (!placa || !modelo || !ano || !cor || !cliente_id) {
    console.log('Uso: node inserir.js <placa> "<modelo>" <ano> "<cor>" <cliente_id>');
    process.exitCode = 1;
} else {
    inserirVeiculo(placa, modelo, ano, cor, cliente_id);
}*/