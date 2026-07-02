// Contador de curtidas

let contador = 0;

const botaoCurtida = document.getElementById("botaoCurtida");
const textoContador = document.getElementById("contador");

botaoCurtida.addEventListener("click", function(){

    contador++;

    textoContador.textContent = contador;

    // Lógica condicional

    if(contador >= 10){
        alert("Obrigado! Você já curtiu 10 vezes!");
    }

});


// Mostrar mensagem

const botaoMensagem = document.getElementById("mostrarMensagem");
const mensagem = document.getElementById("mensagem");

botaoMensagem.addEventListener("click", function(){

    mensagem.textContent = "A acessibilidade digital garante que todas as pessoas possam utilizar a internet de forma inclusiva e ética.";

});