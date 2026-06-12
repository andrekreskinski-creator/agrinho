const botao = document.getElementById("btnMensagem");

botao.addEventListener("click", () => {
    const mensagens = [
        "🌱 Cada árvore plantada é um passo para um futuro melhor!",
        "💚 Pequenas atitudes geram grandes mudanças.",
        "🌎 O planeta precisa da colaboração de todos.",
        "♻️ Reciclar é transformar o presente em um futuro sustentável.",
        "🌳 Preserve a natureza, ela é o nosso maior tesouro."
    ];

    const aleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];

    alert(aleatoria);
});
