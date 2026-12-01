const express = require("express")
const cors = require("cors")
const mysql = require("mysql")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    database:"jogos"
})

db.connect((erro)=>{
    if(erro){
        console.error("Erro ao conectar:", erro)
    }else{
        console.log("Conectado ao BD")
    }
})

const mostrarJogos = (req, res) => {
    const sql = "SELECT id, titulo, plataforma, desenvolvedora, imagem_url AS imagem, preco FROM jogo"
    db.query(sql,(erro, resultados) => {
        if(erro){
            return res.status(500).send("Erro ao consultar o BD")
        }
        res.send(resultados)
    })
}

const atualizarJogo = (req, res)=> {
    const {id} = req.params
    const {titulo, plataforma, desenvolvedora, imagem, preco} = req.body

    if(titulo && plataforma && desenvolvedora && imagem && preco){
        const sql = "UPDATE jogo SET titulo = ?, plataforma = ?, desenvolvedora = ?, imagem_url = ?, preco = ? WHERE id = ?"
        const valores = [titulo, plataforma, desenvolvedora, imagem, preco, id]

        db.query(sql,valores,(erro, resultado)=>{
            if(erro){
                return res.status(500).send("Erro ao atualizar jogo")
            }
            res.send("Jogo atualizado com sucesso")
        })
    }else{
        res.status(400).send("Erro: Preencha todos os campos")
    }
}

const deletarJogo = (req, res)=>{
    const{id}=req.params
    const sql="DELETE FROM jogo WHERE id = ?"

    db.query(sql,[id],(erro,resultado)=>{
        if(erro){
            return res.status(500).send("Erro ao deletar jogo")
        }
        res.send("Jogo deletado com sucesso")
    })
}

const novoJogo = (req, res) => {
    const{titulo, plataforma, desenvolvedora, imagem, preco} = req.body
    if(titulo && plataforma && desenvolvedora && imagem && preco){
        const sql = "INSERT INTO jogo (titulo, plataforma, desenvolvedora, imagem_url, preco) VALUES (?, ?, ?, ?, ?)"
        const valores = [titulo, plataforma, desenvolvedora, imagem, preco]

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

app.get("/listar", mostrarJogos)
app.post("/cadastrar", novoJogo)
app.put("/atualizar/:id", atualizarJogo)
app.delete("/deletar/:id", deletarJogo)

app.listen(porta,()=>{
    console.log(`Servidor rodando (alegria) porta ${porta}`)
})