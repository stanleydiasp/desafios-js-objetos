// Desafio 2 - Construtor vs Factory

// Função Construtora
function Produto(nome, preco) {
  this.nome = nome
  this.preco = preco
}

const produto1 = new Produto("Notebook", 3500)

// Factory Function
function criarProduto(nome, preco) {
  return {
    nome,
    preco
  }
}

const produto2 = criarProduto("Celular", 2000)

console.log("Produto Construtor:", produto1)
console.log("Produto Factory:", produto2)

/*
Vantagem da Factory:
Não depende do 'this' e não precisa usar 'new',
evitando erros comuns de escopo.
*/