// Desafio 1 - Objeto literal e const

const usuario = {
  nome: "João",
  idade: 25
}

// adicionando propriedade
usuario.email = "joao@email.com"

// alterando propriedade
usuario.idade = 26

// removendo propriedade
delete usuario.nome

console.log("Objeto final:", usuario)

/*
Explicação:
O const impede que a variável receba outro objeto,
mas permite modificar as propriedades do objeto.
*/