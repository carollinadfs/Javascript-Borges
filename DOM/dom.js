
let elementosPorClass = document.getElementsByClassName("texto");
let elementoPorID = document.getElementById("formulario");
let elementoPorTag = document.getElementsByTagName("p");

//-------------------------------------------------------//
console.log(elementosPorClass);
console.log(elementoPorID);
console.log(elementoPorTag);

elementoPorTag[0] .textContent = "Video Engraçado"; // modifica o conteudo do elemento
elementoPorTag[0] .style.color = "red";
elementoPorTag[0] .style.fontSize = "30px";

console.log(elementoPorTag[0] .textContent);


//------------------------DESAFIO-----------------------//
// exiba o 2 elemento da variavel elementos ✅
// Crie uma variavel que tenha o valor de um elemento buscado pela sua tag ✅
// Acesse a propriedade innerText da variavel elementoPorTag ( é uma array), vão ter que acessar a posição do elemento e exiba no console.log ✅
// Acesse a propriedade style.color e atribui (=) uma cor red em formato de string para a posição 0 da variavel elementoPorTag✅

                                                                                                 