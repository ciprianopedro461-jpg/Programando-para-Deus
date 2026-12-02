
// 1. Selecionar os elementos HTML
const formulario = document.getElementById("chat-form");
const campoMensagem = document.getElementById("mensagem");
const areaMensagens = document.getElementById("mensagens");

// 2. Função para criar mensagens
function criarMensagem(texto, classe) {

    // Criar contentor
    const container = document.createElement("div");

    // Adicionar classe CSS
    container.classList.add(classe);

    // Criar parágrafo
    const paragrafo = document.createElement("p");

    // Inserir texto no parágrafo
    paragrafo.textContent = texto;

    // Colocar parágrafo dentro do contentor
    container.appendChild(paragrafo);

    // Adicionar contentor à conversa
    areaMensagens.appendChild(container);

    // Deslocar para a mensagem mais recente
    areaMensagens.scrollTop = areaMensagens.scrollHeight;
}

// 3. Escutar o envio do formulário
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recolher mensagem
    const mensagem = campoMensagem.value.trim();

    if (mensagem === "") {
        return;
    }

    // Mensagem do utilizador
    criarMensagem("Tu: " + mensagem, "smsuser");

    // Resposta temporária do Eben
    criarMensagem(
        "Eben: Recebi a tua mensagem! Em breve poderei responder às tuas questões bíblicas.",
        "smseben"
    );

    // Limpar campo
    campoMensagem.value = "";

});
