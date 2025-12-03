let listaDeNumerosSorteados = [];
let numeroLimite = 20;
let numeroSecreto = gerarNumeroAleatorio();
let tenativas = 1;

const exibirTextoNaTela = (tag, texto) => {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function mensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do numero secreto');
    exibirTextoNaTela('p', `Para começar escolha um numero entre 1 a ${numeroLimite}`);
}

mensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    console.log(numeroSecreto);

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'PARABÉNS, VOCÊ GANHOU!!!');
        let palavraTentativa = tenativas > 1 ? 'tentativas' : 'tentativa';
        exibirTextoNaTela('p', `Você acertou! O número secreto é ${numeroSecreto} e precisou de ${tenativas} ${palavraTentativa}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        
    } else if (chute > numeroSecreto) {
        tenativas++;
        exibirTextoNaTela('p', `O número secreto é menor que ${chute}`);
        limparCampo();
    } else {
        tenativas++;
        exibirTextoNaTela('p', `O número secreto é maior que ${chute}`);
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);

    if (listaDeNumerosSorteados.length == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido)
        return numeroEscolhido;
    }
}

function limparCampo() {
    let campo = document.querySelector('input');
    campo.value = "";
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tenativas = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
