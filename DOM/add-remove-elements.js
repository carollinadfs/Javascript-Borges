// crie uma variavel que busque por nome de TAG - Section




let secao = document.getElementsByTagName("section");
let novoParagrafo = document.createElement("p"); //cria um elemento no meu HTML
let formularioElemento = document.getElementById("formulario");
novoParagrafo.textContent = "Paragrafo criado via JS"; // Poe um conteudo no p

//secao[0].appendChild(novoParagrafo);

document.body.appendChild(novoParagrafo);

formularioElemento.removeChild(labelElemento);