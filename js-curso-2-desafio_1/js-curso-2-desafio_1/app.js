let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora do desafio!';

function exibirMensagemConsole() {
    console.log('O botão foi clicado');
}

function exibirMensagemAlerta() {
    alert('Eu amo JS');
}

function nomeDaCidade() {
    let cidade = prompt('Qual a sua cidade?');
    alert(`Estive em ${cidade} e lembrei de você!`);
}

function somaDeDoisNumeros() {
    let num1 = parseFloat(prompt('Digite o primeiro número:'));
    let num2 = parseFloat(prompt('Digite o segundo número:'));
    alert(`A soma dos dois números é: ${num1 + num2}`);
}