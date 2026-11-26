const botoes = document.querySelectorAll("button");


botoes.forEach(function(botao) {
    let curtiu = false;

    botao.addEventListener("click", function botaoClicado() {
        console.log("fui clicado");

        let texto = botao.querySelector("span");

        if (curtiu === false) {
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    });
});

const botaoTema = document.querySelector(".botao-tema");

botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("modo-escuro");
});








