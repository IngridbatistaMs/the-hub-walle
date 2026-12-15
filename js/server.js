const http =  require('http');
const fs = require('fs');
const path = require('path');

const conectar = require('./db');
const inserir = require('./inserir');
const atualizar = require('./atualizar');
const buscar = require('./buscar');
const excluir = require('./excluir');
const listar = require('./listar');

const PORTA = 3000;

function responder(res, status, dados){
    res.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify(dados));
}

function lerCorpo(req){
    return new Promise((resolve) => {
        let corpo = '';
        req.on('data', parte => (corpo += parte));
        req.on('end', () => resolve(corpo ? JSON.parse(corpo) : {}));
    });
}

function arquivoEstatico(req, res){
    const nome = req.url === '/' ? 'index.html' : req.url.slice(1);
    const caminho = path.join(__dirname, 'public',path.basename(nome));
    const tipos = { 
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript'};
    fs.readFile(caminho, (erro, conteudo) => {
        if(erro) { res.writeHead(404); res.end('Arquivo não encontrado');return; }
        res.writeHead(200, {'Content-Type': tipos[path.extname(caminho)] || 'text/plain'} +'; charset=utf-8');
        res.end(conteudo);
    });
}

const servidor = http.createServer(async (req, res) => {
    const [rota, id] = req.url.split('/').filter(Boolean).slice(1);

    try {

        if(!req.url.startsWith('/api/')) return arquivoEstatico(req, res);

        if(req.method === 'GET' && rota === 'produtos'){
            return responder(res, 200, await listar());
        }
        if(req.method === 'GET' && rota === 'categorias'){
            const conexao = await conectar();
            const[categorias] = await conexao.query('SELECT id_categoria, nome FROM categorias ORDER BY nome');
            await conexao.end();
        }
        if(req.method === 'POST' && rota === 'produtos'){
            const{nome, preco, estoque, id_categoria} = await lerCorpo(req);
            const novoId = await inserir(nome, preco, estoque, id_categoria);
            return responder(res, 201,{mensagem: `Produto cadastrado com id ${novoId}.`});
        }
        if(req.method === 'PUT' && rota === 'produtos' && id){
            const {preco} = await lerCorpo(req);
            const linhas = await atualizar(id, preco);
            if(linhas === 0) return responder(res, 404, {erro: 'Produto não encontrado.'});
            return responder(res, 200,{mensagem: `Preco do produto ${id} atualizado.`});
        }
        if(req.method === 'DELETE' && rota === 'produtos' && id){
            const linhas = await excluir(id);
            if(linhas === 0) return responder(res, 404, {erro: 'Produto não encontrado.'});
            return responder(res, 200,{mensagem: `Produto ${id} excluido.`});
        }

        responder(res,404,{erro: "Rota não encontrada."})
    }catch(erro){
        responder(res,404,{erro: erro.message});
    }
});