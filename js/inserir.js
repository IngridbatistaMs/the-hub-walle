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
async function inserirAgendamento(nome, cpf, email, telefone, placa, data, hora, modelo, box, mecanico) {
    let conexao;
    try {
        if (!nome || !cpf || !email || !telefone || !placa || !data || !hora || !modelo || !box || !mecanico) {
            throw new Error("Todos os campos são obrigatórios: nome, cpf, email, telefone, placa, data, hora,  modelo, box, mecanico");
        }
        conexao = await conectar();
        const sql = `
            INSERT INTO ordens_servico (data_agendamento, box, status_os, veiculo_id, mecanico_id, atendente_id)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const valores = [ nome, cpf, email, Number(telefone), placa, data, hora, modelo, box, mecanico];
        const [resultado] = await conexao.execute(sql, valores);
        
        console.log("Agendamento realizado com sucesso!");
        console.log("ID do agendamento gerado:", resultado.insertId);
        return resultado.insertId;
    } catch (erro) {
        console.error("Erro ao inserir o agendamento:", erro.message);
    } finally {
        if (conexao) {
            await conexao.end();
        }
    }
}
module.exports = { inserirUsuario, inserirVeiculo, inserirAgendamento };

/*const [placa, modelo, ano, cor, cliente_id] = process.argv.slice(2);
if (!placa || !modelo || !ano || !cor || !cliente_id) {
    console.log('Uso: node inserir.js <placa> "<modelo>" <ano> "<cor>" <cliente_id>');
    process.exitCode = 1;
} else {
    inserirVeiculo(placa, modelo, ano, cor, cliente_id);
}*/