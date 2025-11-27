                    //Alert - Apresenta uma mensagem na tela
window.alert("Olá Turma do borges")
//Confirm - Pergunta com ok/ cancela (Retorna com um True ou false)
window.confirm("O jonas vai casar!")
//Prompt - Pega o texto da tela
window.prompt("qual o seu nome?")

//Comentario em linha
/*
Comentario em texto
*/

//console.log("Multimidia")

//let nome = prompt("Informe o seu nome: ")

//console.log("Bem vindo!" + nome)

//let numero1 = prompt("Digite o primeiro número: ")
//let numero2 = prompt("Digite o segundo número: ")

//let resultado = numero1 + numero2

//let numero1 = Number.parseInt(prompt("Digite o primeiro número: "))
//let numero2 = Number.parseInt(prompt("Digite o segundo número: "))

//let resultado = numero1 + numero2

let numero1 = Number.parseFloat(prompt("Digite o primeiro número: "))
let numero2 = Number.parseFloat(prompt("Digite o segundo número: "))

let resultado = numero1 + numero2

console.log(resultado)

let idade =window.prompt("Qual a sua idade?")

if(idade >= 18){
    console.log("Maior de Idade!")

}else{
    console.log("Você é menor de idade!")
}

switch (idade) {
    case "18":
        console.log("Maior de Idade!")
        break;

        case "27":
            console.log("Esta perto dos 30!")
            break;
       
    default:
        console.log("Nada a dizer")
        break;
}