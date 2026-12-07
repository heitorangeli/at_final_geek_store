const express = require("express")
const cors = require("cors")
const mysql = require("mysql")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    database:"db_geekstore"
})

const dadosDiscoValidos = ({ nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao }) => {
    const textos = [nome, categoria, descricao, marca, imagem_url, data_lancamento, condicao]
    const textosValidos = textos.every(campo => campo && String(campo).trim() !== "")
    const precoValido = preco !== "" && preco !== null && preco !== undefined && !Number.isNaN(Number(preco))
    const qtdValida = quantidade !== "" && quantidade !== null && quantidade !== undefined && !Number.isNaN(Number(quantidade))
    return textosValidos && precoValido && qtdValida
}

db.connect((erro)=>{
    if(erro){
        console.error("Erro ao conectar:", erro)
    }else{
        console.log("Conectado ao BD")
    }
})

const mostrarDiscos = (req, res) => {
    const sql = "SELECT id, nome, categoria, descricao, marca, preco, quantidade, imagem_url, DATE_FORMAT(data_lancamento, '%d/%m/%Y') AS data_lancamento, condicao, destaque, DATE_FORMAT(data_cadastro, '%d/%m/%Y') AS data_cadastro FROM disco"
    db.query(sql,(erro, resultados) => {
        if(erro){
            return res.status(500).send("Erro ao consultar o BD")
        }
        res.send(resultados)
    })
}

const atualizarDisco = (req, res)=> {
    const {id} = req.params
    const {nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque} = req.body

    if(dadosDiscoValidos(req.body)){
        const sql = "UPDATE disco SET nome = ?, categoria = ?, descricao = ?, marca = ?, preco = ?, quantidade = ?, imagem_url = ?, data_lancamento = ?, condicao = ?, destaque = ?, data_cadastro = ? WHERE id = ?"
        const valores = [nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, id]

        db.query(sql,valores,(erro, resultado)=>{
            if(erro){
                return res.status(500).send("Erro ao atualizar disco")
            }
            res.send("Disco atualizado com sucesso")
        })
    }else{
        res.status(400).send("Erro: Preencha todos os campos")
    }
}

const deletarDisco = (req, res)=>{
    const{id}=req.params
    const sql="DELETE FROM disco WHERE id = ?"

    db.query(sql,[id],(erro,resultado)=>{
        if(erro){
            return res.status(500).send("Erro ao deletar disco")
        }
        res.send("Disco deletado com sucesso")
    })
}

const novoDisco = (req, res) => {
    const{nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque} = req.body
    if(dadosDiscoValidos(req.body)){
        const sql = "INSERT INTO disco (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        const valores = [nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque]

        db.query(sql, valores,(erro, resultado)=>{
            if(erro){
                return res.status(500).send("erro ao inserir jogo")
            }
            res.send("Jogo cadastrado com sucesso")
            })
        }else{
            res.status(400).send("Erro: Preencha todos os campos")
    }
}
//Middlewares

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const porta = 3000

app.get("/listar", mostrarDiscos)
app.post("/cadastrar", novoDisco)
app.put("/atualizar/:id", atualizarDisco)
app.delete("/deletar/:id", deletarDisco)

app.listen(porta,()=>{
    console.log(`Servidor rodando (alegria) porta ${porta}`)
})