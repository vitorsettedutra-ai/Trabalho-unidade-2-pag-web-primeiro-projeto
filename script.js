let botoes = document.querySelectorAll(".botao-curtir");

botoes.forEach(function (botao) {
    let curtiu = false;
    let texto = botao.querySelector(".contador");

    botao.addEventListener("click", function () {
        if (curtiu === false) {
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    });
});