// Seleção de elementos do DOM
const lista = document.querySelector("#lista");
const overlay = document.querySelector("#overlay");
const criarTarefa = document.querySelector("#criarTarefa");
const mensagemVazia = document.querySelector("#mensagem-vazia");
const busca = document.querySelector("#busca");

function abrirModal(){
    overlay.classList.add("active");
    criarTarefa.classList.add("active");
}

function fecharModal(){
    overlay.classList.remove("active");
    criarTarefa.classList.remove("active");
}

function buscarTarefas(){
    fetch("http://localhost:3000/tarefas")
    .then(res => res.json())
    .then(res => {
        inserirTarefas(res);
    })
    .catch(err => console.error("Erro ao buscar tarefas:", err));
} 
buscarTarefas();

function inserirTarefas(listaDeTarefas){
    if(listaDeTarefas.length > 0){
        mensagemVazia.style.display = "none";
        lista.innerHTML = "";
        
        listaDeTarefas.forEach(tarefa => {
            lista.innerHTML += `
                <li>
                    <h5>${tarefa.titulo}</h5>
                    <p>${tarefa.descricao}</p>
                    <span class="card-data">
                        Criada em: ${tarefa.dataCriacao || "sem data"}
                    </span>
                    <div class="actions">
                        <box-icon name='trash' size="sm" onclick="deletarTarefa('${tarefa.id}')"></box-icon>
                    </div>
                </li>
            `;
        });
    } else {
        lista.innerHTML = "";
        mensagemVazia.style.display = "block";
    }
}

function novaTarefa(event){
    event.preventDefault();
    
    let tarefa = {
        titulo: document.querySelector("#titulo").value,
        descricao: document.querySelector("#descricao").value,
        dataCriacao: new Date().toLocaleDateString("pt-BR")
    };

    fetch("http://localhost:3000/tarefas",{
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(tarefa)
    })
    .then(res => res.json())
    .then(() => {
        fecharModal();
        buscarTarefas();
        document.querySelector("#criarTarefa form").reset();
    });
}

function deletarTarefa(id){
    fetch(`http://localhost:3000/tarefas/${id}`,{
        method: "DELETE",
    })
    .then(() => {
        alert("Tarefa deletada com sucesso!");
        buscarTarefas();
    });
}

function pesquisarTarefas() {
    const lis = document.querySelectorAll("#lista li");
    const textoBusca = busca.value.toLowerCase();

    lis.forEach(li => {
        const tituloCard = li.querySelector("h5").innerText.toLowerCase();

        if (tituloCard.includes(textoBusca)) {
            li.classList.remove("oculto");
        } else {
            li.classList.add("oculto");
        }
    });
}