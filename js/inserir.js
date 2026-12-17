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
        const telefoneLimpo = telefone.replace(/\D/g, "");
        const valores = [ nome, cpf, email, telefoneLimpo, nivelAcesso, senha];
        const [resultado] = await conexao.execute(sql, valores);
        
        console.log("Usuário cadastrado com sucesso!");
        console.log("ID do usuário gerado:", resultado.insertId);
        return resultado.insertId;
    } catch (erro) {
        console.error("Erro ao inserir usuário:", erro.message);
        throw erro;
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
            throw new Error("Todos os campos são obrigatórios: ");
        }
        conexao = await conectar();
        let [clientes] = await conexao.execute("SELECT id FROM clientes WHERE cpf = ?", [cpf]);
        let clienteId;
        if(clientes.length > 0){
            clienteId = clientes[0].id;
        }else{
            const [resCliente] = await conexao.execute(
                "INSERT INTO clientes (nome_completo, cpf, email, telefone) VALUES (?, ?, ?, ?)",
                [nome, cpf, email, telefone]
            );
            clienteId = resCliente.insertId;
        }

        const placaFormatada = placa.toUpperCase().trim();
        let [veiculos] = await conexao.execute("SELECT id FROM veiculos WHERE placa = ?", [placaFormatada]);
        let veiculoId;
        if (veiculos.length > 0) {
            veiculoId = veiculos[0].id;
        } else {
            const anoAtual = new Date().getFullYear();
            const [resVeiculo] = await conexao.execute(
                "INSERT INTO veiculos (placa, modelo, ano, cor, cliente_id) VALUES (?, ?, ?, ?, ?)",
                [placaFormatada, modelo.trim(), anoAtual, "Não informada", clienteId]
            );
            veiculoId = resVeiculo.insertId;
        }

        // 3. Busca o mecânico cadastrado na tabela usuarios pelo nome
        const [mecanicos] = await conexao.execute(
            "SELECT id FROM usuarios WHERE nome_completo LIKE ? AND nivel_acesso = 'Mecânico' LIMIT 1",
            [`%${mecanico.trim()}%`]
        );
        if (mecanicos.length === 0) {
            throw new Error(`Mecânico "${mecanico}" não encontrado no banco. Use um nome cadastrado (ex: João Mecânico ou Pedro Mecânico).`);
        }
        const mecanicoId = mecanicos[0].id;

        // 4. Formata a data/hora para DATETIME do MySQL e insere em ordens_servico
        const dataHoraAgendamento = `${data} ${hora}:00`;
        const sql = `
            INSERT INTO ordens_servico (data_agendamento, box, status_os, veiculo_id, mecanico_id, atendente_id)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const valores = [dataHoraAgendamento, box.trim(), "Agendado", veiculoId, mecanicoId, null];
        const [resultado] = await conexao.execute(sql, valores);

        console.log("Agendamento realizado com sucesso! ID:", resultado.insertId);
        return resultado.insertId;
    } catch (erro) {
        console.error("Erro ao inserir o agendamento:", erro.message);
        throw erro;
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