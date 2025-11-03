const listaTarefas = document.getElementById("listaTarefas");
let itemArrastado = null;

//Quando o usuário começa a arrastar um item
listaTarefas.addEventListener("dragstart", (e) =>{
    itemArrastado = e.target.closest("li");
    if(itemArrastado){
        setTimeout(() => {
            itemArrastado.classList.add("arrastando");
        }, 0);
    }
});

//Quando o item arrastado passa por cima de outro item
listaTarefas.addEventListener("dragover",(e) => {
    e.preventDefault(); //Nessário para permitir o 'Drop'
    const itemSobre = e.target.closest("li");

    if(itemSobre && itemSobre !== itemArrastado){
        //Decide se insere antes ou depois, baseado na posição Y do mouse
        const retangulo = itemSobre.getBoundingClientRect();
        const meio = retangulo.top + (retangulo.height / 2);

        if(e.clientY < meio){
            listaTarefas.insertBefore(itemArrastado, itemSobre);
        }else{
            listaTarefas.insertBefore(itemArrastado, itemSobre.nextSibling);
        }
    }
});

//Quando o usuário solta o item
listaTarefas.addEventListener("dragend", (e) => {
    if(itemArrastado){
        itemArrastado.classList.remove("arrastando");
        itemArrastado = null;
    }
});

function adicionarTarefa() {

    //recebe valor do input do usuário
    const inputTarefa = document.getElementById("inputTarefa");
    let tarefa = inputTarefa.value.trim();
    const mensagem = document.getElementById("mensagem");

    // REQ 1: Validação de 5 caracteres
    if (tarefa.length < 5) {
        //REQ 2: Mensagem de erro com classe CSS
        let mensagemErro = (tarefa ==="")
            ? "Digite uma tarefa para adicioná-la a sua lista!"
            : "A tarefa deve ter no mínimo 5 caracteres";
        mensagem.textContent = mensagemErro;
        mensagem.className = "erro"; // Adiciona a classe .erro
    } else {
        //REQ 2: Mensagem de sucesso com classe CSS
        let mensagemSucesso = "Tarefa adicionada com sucesso!";
        mensagem.textContent = mensagemSucesso;
        mensagem.className = "sucesso"; // Adiciona a classe .sucesso

        //REQ 5: cria novo item (li) e insere na (lista ul) e torna o <li> arrastável
        const listaTarefas = document.getElementById("listaTarefas");
        let novaTarefa = document.createElement("li");
        novaTarefa.draggable = true;

        const icone = document.createElement("span");
        icone.textContent = "📌";
        icone.className = "icone-tarefa";
        

        //Cria o SPAN para o texto (para podermos editar)
        const spanTexto = document.createElement("span");
        spanTexto.textContent = tarefa;
        spanTexto.className = "texto-tarefa";

        // Cria um contêiner para os botões
        const divBotoes = document.createElement("div");

        //REQ 4: Botão de Editar
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn-acao";
        btnEditar.onclick = function(){
            // Chama a nova função de edição
            editarTarefa(spanTexto, btnEditar);
        };
        //REQ 3: Botão de Excluir
        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn-acao";
        btnExcluir.onclick = function(){
            //Remove o 'pai' do botão (o <li>)
            listaTarefas.removeChild(novaTarefa);
            mensagem.textContent = "Tarefa Removida.";
            mensagem.className = "erro";
        };

        // Monta o <li> (Item da Lista)
        novaTarefa.appendChild(icone);
        novaTarefa.appendChild(spanTexto);
        novaTarefa.appendChild(btnEditar);
        novaTarefa.appendChild(btnExcluir);
        novaTarefa.appendChild(divBotoes);
        
       

        // Adiciona o <li> na <ul>
        listaTarefas.appendChild(novaTarefa);
    }
    inputTarefa.value = ""; //limpa o input do usuário
    inputTarefa.focus(); // Coloca o foco de volta no input
}
//REQ 4: Função para editar tarefa
function editarTarefa(spanTexto, btnEditar){

    console.log("--- FUNÇÃO editarTarefa() CHAMADA ---");
    console.log("Botão clicado:", btnEditar);
    console.log("Texto ATUAL do botão:", btnEditar.textContent);
    console.log("Span recebido:", spanTexto);

    //Pega o <li> pai
    const liPai = btnEditar.closest("li");
    const mensagem = document.getElementById("mensagem");

    //Se o botão está no modo "Editar"
    if(btnEditar.textContent === "Editar"){

        console.log("MODO EDITAR: Entrou no 'if (btnEditar.textContent === \"Editar\")'");

        //Cria um campo de input com o texto atual
        const inputEdicao = document.createElement("input");
        inputEdicao.type = "text";
        inputEdicao.value = spanTexto.textContent;
        inputEdicao.className = "input-edicao"; // Usa o estilo CSS

        console.log("MODO EDITAR: Tentando substituir o <span> por um <input>...");


        //Substitui o <span> pelo <input>
        liPai.replaceChild(inputEdicao, spanTexto);

        console.log("MODO EDITAR: Substituição FEITA COM SUCESSO.");

        inputEdicao.focus();//Foca no input

        //Muda o botão para 'salvar'
        btnEditar.textContent = "Salvar";

        console.log("MODO EDITAR: Texto do botão alterado para 'Salvar'.");

        inputEdicao.addEventListener('keyup', (e) => {
            if(e.key === 'Enter'){
                editarTarefa(spanTexto, btnEditar);
            }
        });
    }

    else if (btnEditar.textContent === "Salvar"){ // Se o botão está no modo "salvar"

    console.log("MODO SALVAR: Entrou no 'else if (btnEditar.textContent === \"Salvar\")'");
        // Pega o input que está agora no <li>
    const inputEdicao = liPai.querySelector(".input-edicao");

    const novoTexto = inputEdicao.value.trim();

            //Validação (Req1) também na edição
    if(novoTexto.length <5){
        mensagem.textContent = "A tarefa editada deve ter no mínimo 5 caracteres!";
        mensagem.className = "erro";
        inputEdicao.focus(); // Mantém o foco no input
        return;
    }
        spanTexto.textContent = novoTexto;
        liPai.replaceChild(spanTexto, inputEdicao);
        btnEditar.textContent = "Editar";
        console.log("MODO SALVAR: Tarefa salva, botão alterado de volta para 'Editar'. ");

        console.warn("O texto do botão não é 'Editar' nem 'Salvar'. O texto é: '" + btnEditar.textContent + "'");

        mensagem.textContent = "Tarefa Atualizada!";
        mensagem.className = "sucesso";
    }
}

