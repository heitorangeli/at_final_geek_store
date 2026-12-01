const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById("btnCadastrar")
const btnCancelar = document.getElementById("btnCancelar")
const modal = document.getElementById("modalCadastro")
const form = document.getElementById("formJogo")
const lista = document.getElementById("listarJogos")
const mensagemVazia = document.getElementById("mensagemVazia")

let idEditando = null

btnCadastrar.addEventListener("click", ()=>{
    idEditando = null
    form.reset()
    modal.showModal()
})
btnCancelar.addEventListener("click", ()=>{
    modal.close()
})
modal.addEventListener("close", ()=>{
    idEditando = null
    form.reset()
})


async function carregarJogos(){
    try{
        const resposta = await fetch(API_URL + '/listar')
        const jogos = await resposta.json()
       
        lista.innerHTML=""

        if(jogos.length == 0){
            mensagemVazia.hidden=false
            lista.appendChild(mensagemVazia)
            return
        }

        mensagemVazia.hidden = true

        jogos.forEach(jogo => {
            criarCard(jogo)
        })
    }catch (erro){
        console.error("Erro ao carregar jogos: ", erro)
        alert("Não foi possível conectar ao servidor")  
    }
}



form.addEventListener("submit", async (evento)=>{
    evento.preventDefault()
    if(idEditando !== null){
        await atualizarJogo(idEditando)
    }else{
        await cadastrarJogo()
    }
})

    async function cadastrarJogo(){
    const novoJogo = {
        titulo: document.getElementById("titulo").value.trim(),
        plataforma: document.getElementById("plataforma").value.trim(),
        desenvolvedora: document.getElementById("desenvolvedora").value.trim(),
        imagem: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    }
    try{
        const resposta = await fetch(API_URL + '/cadastrar',{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoJogo)
        })
        if(resposta.ok){
            form.reset()
            modal.close()
            carregarJogos()
        }else{
            alert("Erro ao salvar jogos. Verifique DB")
        }
    }catch (erro){
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function atualizarJogo(id){
    const jogoAtualizado = {
        titulo: document.getElementById("titulo").value.trim(),
        plataforma: document.getElementById("plataforma").value.trim(),
        desenvolvedora: document.getElementById("desenvolvedora").value.trim(),
        imagem: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    }
    try{
        const resposta = await fetch(API_URL + `/atualizar/${id}`,{
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(jogoAtualizado)
        })
        if(resposta.ok){
            modal.close()
            carregarJogos()
        }else{
            alert("Erro ao atualizar jogo. Verifique DB")
        }
    }catch (erro){
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function deletarJogo(id){
    try{
            const resposta = await fetch(API_URL + `/deletar/${id}`,{
                method: "DELETE"
            })
            if(resposta.ok){
                carregarJogos()
            }else{
                alert("Erro ao excluir jogo.")
            }
        }catch (erro){
            console.error("Erro na requisição: ", erro)
            alert("Erro de conexão com o servidor")
        }
    }

function criarCard(jogo){
    const {id, titulo: nome, plataforma, desenvolvedora, imagem, preco} = jogo

    const card = document.createElement("article")
    card.classList.add("card-jogo")
    const capa = document.createElement("div")
    capa.classList.add("capa")
    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem
    capa.appendChild(imagemCapa)
    const info = document.createElement("div")
    info.classList.add("info-jogo")
    const titulo = document.createElement("h3")
    titulo.textContent = nome
    const nomePlataforma = document.createElement("p")
    nomePlataforma.textContent = "Plataforma:" + plataforma
    const nomeDesenvolvedora = document.createElement("p")
    nomeDesenvolvedora.textContent = "Desenvolvedora: " + desenvolvedora
    const valor = document.createElement("strong")
    valor.textContent = preco.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})


    const acoesCard = document.createElement("div")
    acoesCard.classList.add("acoes-card")

    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.classList.add("btn-editar")
    btnEditar.textContent = "Editar"
    btnEditar.addEventListener("click",() => {
        idEditando = id
        document.getElementById("titulo").value = nome
        document.getElementById("plataforma").value = plataforma
        document.getElementById("desenvolvedora").value = desenvolvedora
        document.getElementById("imagem").value = imagem
        document.getElementById("preco").value = preco
        modal.showModal()
    })

    const btnExcluir = document.createElement("button")
    btnExcluir.type = "button"
    btnExcluir.classList.add("btn-excluir")
    btnExcluir.textContent = "Excluir"
    btnExcluir.addEventListener("click",()=>deletarJogo(id))

    acoesCard.append(btnEditar, btnExcluir)
    info.append(titulo, nomePlataforma, nomeDesenvolvedora, valor)
    card.append(capa, info, acoesCard)
    lista.append(card)
}
carregarJogos()