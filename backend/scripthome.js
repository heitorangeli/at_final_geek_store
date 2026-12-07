const API_URL = "http://localhost:3000"

const lista = document.getElementById("listarDiscos")
const mensagemVazia = document.getElementById("mensagemVazia")


async function carregarDiscos(){
    try{
        const resposta = await fetch(API_URL + '/listar')
        if(!resposta.ok){
            throw new Error("Falha ao buscar discos")
        }
        const discos = await resposta.json()
       
        lista.innerHTML=""

        if(discos.length === 0){
            mensagemVazia.hidden=false
            return
        }

        mensagemVazia.hidden = true

        const categoriasLista = document.getElementById("listaCategorias");
        categoriasLista.innerHTML = "";

        const categoriasUnicas = [...new Set(discos.map(d => d.categoria))];

        categoriasUnicas.forEach(categoria => {
            const itemLista = document.createElement("li");
            itemLista.textContent = categoria;
            categoriasLista.appendChild(itemLista);
        });

        discos.forEach(disco => {
            criarCard(disco)
        })
    }catch (erro){
        console.error("Erro ao carregar discos: ", erro)
        alert("Não foi possível conectar ao servidor")  
    }
}

function criarCard(disco){
    const {id, nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro}= disco

    const card = document.createElement("article")
    card.classList.add("card-disco")
    card.setAttribute("nome", nome);

    const capa = document.createElement("div")
    capa.classList.add("capa")
    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem_url
    capa.appendChild(imagemCapa)
    const info = document.createElement("div")
    info.classList.add("info-disco")
    const titulo = document.createElement("h3")
    titulo.classList.add("titulo")
    titulo.textContent = nome
    const nomeCategoria = document.createElement("p")
    nomeCategoria.textContent = "Categoria: " + categoria
    const nomeMarca = document.createElement("p")
    nomeMarca.textContent = "Marca: " + marca
    const valor = document.createElement("strong")
    valor.textContent = preco.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})
    valor.classList.add("valor")
    const descricaoDisco = document.createElement("p")
    descricaoDisco.textContent = "Descrição: " + descricao
    const dataLancamento = document.createElement("p")
    dataLancamento.textContent = "Data de Lançamento: " + data_lancamento
    const condicaoDisco = document.createElement("p")
    condicaoDisco.textContent = "Condição: " + condicao
    const destaqueDisco = document.createElement("p")
    destaqueDisco.textContent = "Destaque: " + (destaque ? "Sim" : "Não")
    const quantidadeDisco = document.createElement("p")
    quantidadeDisco.textContent = "Quantidade disponível: " + quantidade

    const acoesCard = document.createElement("div")
    acoesCard.classList.add("acoes-card")

    info.append(
        titulo,
        nomeCategoria,
        nomeMarca,
        descricaoDisco,
        dataLancamento,
        condicaoDisco,
        destaqueDisco,
        quantidadeDisco,
        acoesCard,
        valor
    )

    card.append(capa, info)
    lista.appendChild(card)
}

function buscarnome() {
    const termobusca = document.getElementById('buscainput').value.trim().toLowerCase()
    
    if(!termobusca) {
        alert('Digite um nome válido')
        return
    }

    const elementosnosite = document.querySelectorAll('[nome]')
    let encontrado = null

    for (let elemento of elementosnosite) {
        const nomeElemento = elemento.getAttribute('nome').toLowerCase();

        if (nomeElemento.includes(termobusca)) {
            encontrado = elemento;
            break
        }
    }

    if(encontrado){
        encontrado.scrollIntoView({behavior: 'smooth', block: 'center'})
    } else{
        alert('nome não encontrado')
    }
}

carregarDiscos()