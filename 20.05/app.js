const express = require('express');

//inicializando/instanciando o Express
const app = express();

const PORT = 3000;

app.use(express.urlencoded({extended: true}));
app.use(express.json());

//Rotas da aplicação

app.get('/', (req, res) => {
    console.log("Requisição tipo get realizada na rota /");
    res.send('<h1>Bem vindo ao sistema XPTO</h1>');
})

app.get('/cadastrocliente', (req, res) => {
    console.log('Requisição tipo get na rota /cadastrocliente');
    res.send('<h1>Cadastro de Cliente</h1>');
})

app.get('/buscar', (req, res) => {
    const termoDeBusca = req.query.termo;
    if(termoDeBusca){
        res.send(`<h1>Voce pesquisou por ${termoDeBusca}</h1>`);
        console.log('Requisição tipo get na rota /buscar');
    }else{
        res.send(`<h1>Erro, nenhum parametro passado</h1>`);
        console.log('Requisição tipo get na rota /buscar deu erro');
    }
})

app.get('/login', (req, res) => {
    const plogin = req.query.login;
    const psenha = req.query.senha;

    if(plogin === 'alex' && psenha === '12345'){
        res.send(`<h1>Seja bem vindo ${plogin}!</h1>`);
    }else{
        res.send(`<h1>Usuario e ou senha incorreto!</h1>`);
    }
})


app.post('/recebeform', (req, res) => {
    const dados = req.body;
    console.log("Dados vindo do form: ", dados);
    res.send('<h1>Dados enviados</h1>');
})

app.post('/login', (req, res) => {
    const {login, senha} = req.body;
    console.log(`Login: ${login}, Senha${senha}`);
    if(login === 'alex' && senha ==='12345'){
        res.status(200).send(`<h1>Bem vindo ao sistema, ${login}</h1><h4>o que vamos fazer hoje?</h4>`);
    } else{
        res.status(401).send(`<h1>Login e/ou senha incorretos</h1>`);
    }
})

app.post('/cadastrarproduto', (req, res) => {
    const {codigo, nome, preco} =req.body;
    if(codigo && nome && preco){
        res.status(202).send(`<h1>Produto inserido</h1><p>Codigo: ${codigo}</p> | <p>Nome: ${nome}</p> | <p>Preço: R$${preco}</p>`);
    }else{
        res.status(400).send(`<h1>Voce não informou algum dos 3 parametros</h1>`);
    }
})

app.put('/editaronibus', (req, res) => {
    const {numero, linha, lugares} = req.body;
    if(numero && linha && lugares){
        res.status(200).send(`<h1>Busão alterado</h1><p>numero ${numero} | linha ${linha} | lugares ${lugares}</p>`)
    }else{
        res.status(400).send(`<h1>Faltou algum parametro</h1>`)
    }
})

//startando o servidor na porta 3000
app.listen(PORT, () => {
    console.log('Servidor rodando na porta', PORT);
})