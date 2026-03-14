// Desafio 5 - JSON vs JS Object

const objeto = {
  nome: "Lucas",
  idade: 22,
  falar() {
    console.log("Olá")
  }
}

const json = JSON.stringify(objeto)

console.log("Objeto original:", objeto)
console.log("Convertido para JSON:", json)

/*
A função desaparece no JSON.
Isso ocorre porque JSON armazena apenas dados,
não comportamentos.
*/