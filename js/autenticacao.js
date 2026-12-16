const conectar = require("./db");
const bcrypt = require("bcryptjs");

async function autenticarUsuario(identificador, senha) {
    if (!identificador || !senha) {
        return {
            sucesso: false,
            mensagem: "Informe o e-mail ou CPF e a senha."
        };
    }

    let conexao;

    try {
        conexao = await conectar();

        const sql = `
            SELECT senha, nivel_acesso
            FROM usuarios
            WHERE email = ? OR cpf = ?
            LIMIT 1
        `;

        const [usuarios] = await conexao.execute(sql, [
            identificador,
            identificador
        ]);

        if (usuarios.length === 0) {
            return {
                sucesso: false,
                mensagem: "Usuário não encontrado."
            };
        }

    } catch (erro) {
        console.error("Erro ao conectar ao banco:", erro.message);

        return {
            sucesso: false,
            mensagem: "Não foi possível acessar o banco de dados."
        };

    } finally {
        if (conexao) {
            await conexao.end();
        }
    }
}

module.exports = { autenticarUsuario }; 