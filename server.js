// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// 3 - Importa a conexão com o banco de dados
const db = require("../db.js");

// 4 - Importar o session que permite gerenciar sessões de usuário
const session = require("express-session");

// 5 - Importa o bcryptsjs - para criptografar e comparar senhas
const bcrypt = require("bcryptjs");

// 6 - Cria o SERVIDOR  (como ligar um PC)
const app = express();

// 4 - Ativa o CORS  - libera a comunicação 
//      entre front-end e back-end
app.use(cors());

// 5 - Ativa o leitor de JSON 
//   - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// 6 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato, 
// essa função executa 

app.post("/contato",(req,res) => {
    // 7 - req-body contém os 
    // dados enviados pelo form (nome,email,mensagem)
    console.log(req.body);   
        // Mostra os dados no terminal pra você ver
    
    // 8 - Envia uma resposta de volta para o navegador
    res.send("Mensagem recebida com sucesso!");
    }); 

//2 - Define a rota POST "/cadastro"
//aponta para cadastro.html
app.post("/cadastro",async (req,res) => {
    try{
        //const nome =  req.body.nome
        //const email = req.body.email
        //const senha = req.body.senha

        const {nome,email,senha} = req.body // forma destruturada JS

        if(!nome || !email || !senha){
            return res.status(400).json({erro:"Preencha todos os campos"})
        }

        // Cria um array[rows] e guardo dentro o resultado do select
        const [rows] =  db.execute("SELECT id FROM tb_usuarios WHERE email=?",[email])
        // busca se o e-mail existe no banco e retorna o id
        if(rows.length > 0){
            return res.status(409).json({erro:"E-mail já cadastrado"})
        }

        // Criptografa a senha e guarda dentro da variável
        const senhaHash = await bcrypt.hash(senha,10);
            // gera o hash da senha com custo 10(mais seguro)

        await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES(?,?,?)",
            [nome,email,senhaHash])
            // substitui os ? pelos valores reais vindo do form
        
        res.status(201).json({mensagem: "Cadastro realizado com sucesso"})
            // retorna 201 (criado com sucesso)
    
    } catch(erro){
        // Retorna 500 se o servidor não conseguir cadastrar
        console.error(erro); // aparece no terminal pro dev
        res.status(500).json({erro: "Erro ao cadastrar usuário!"})
    }
})    

//3 - Define a rota POST "/login"
//aponta para login.html
app.post("/login", async(req,res) => {
    try{
       const email = req.body.email
       const senha = req.body.senha

       if(!email || !senha) {
           return res.status(400).json({mensagem: "Preencha todos os campos"})
       }       

       //Cria um array[rows] e guardo dentro o resultado do select
       const [rows] = 
       await db.execute("SELECT id,nome,email,senha FROM tb_usuarios WHERE email=?,[email]")
       //Busca se o email existe no banco e retorna o ID

       if(rows.length ==0) {
         //Retorna 401 se nao achar o usuario com esse email
         return res.status(401).json({erro: "Usuario nao encontrado"})
       };

       const usuario = rows[0]
       // Pega primeiro(e unico) resultado da consulta SQL

       //Descriptografar a senha e guarda dentro de uma variavel
       const senhaCorreta = await bcrypt.compare(senha,usuario.senha)
       // Compare a senha digitada no form com a senha hash salva no banco (true/false)

       if(!senhaCorreta){
         //Senha hash for diferente da senha da digitada = form

         return res.status(401).json({erro: "senha invalida!"})
       }

       req.session.usuario = {
        //Cria a sessao do servidor com os dados do usuario
        id:usuario.id, //ID interno do usuario
        nome: usuario.nome, //Nome para exibir na interface
        email: usuario.email, //Email para referencia futura
       }
       res.status(200).json({mensagem: "Login realizado com sucesso!"})
       //Status 200 -> sucesso!
    } catch(erro){
        console.log(erro); //Aparece no terminal
        res.status(500).json({erro: "Erro ao fazer login"})
    }

})  

    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });

    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });

    