function mensagem() {
    console.log("Olá, mundo!");
}

mensagem();

function nome(maiconir){
    console.log("Olá, " + maiconir + "!");
}

nome("Maiconir");

function valorDobro(numero) {
    return numero * 2;  
}
    let resultadoDobro = valorDobro(5);
    console.log(resultadoDobro);


function valorMedia(a, b, c) {
    return (a + b + c) / 3;
}
    
let resultadoMedia = valorMedia(4, 6, 8);
console.log(resultadoMedia)


function valorMaior() {
    let num1 = 10;
    let num2 = 5;
    let resultado = Math.max(num1, num2);
    console.log("O maior número entre " + num1 + " e " + num2 + " é " + resultado);
}

valorMaior();

function valorMultiplicacao() {
    let num1 = 4;
    let num2 = 6;
    let resultado = num1 * num2;
    console.log("A multiplicação de " + num1 + " e " + num2 + " é " + resultado);
}

valorMultiplicacao();