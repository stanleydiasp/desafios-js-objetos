// Desafio 3 - Getters, Setters e proteção

const ContaBancaria = {
  _saldo: 1000,

  get saldo() {
    return this._saldo
  },

  set saldo(valor) {
    if (valor < 0) {
      console.error("Saldo não pode ser negativo")
      return
    }

    this._saldo = valor
  }
}

ContaBancaria.saldo = 500
ContaBancaria.saldo = -200

console.log("Saldo:", ContaBancaria.saldo)

// Object.seal()
const contaSeal = { saldo: 100 }

Object.seal(contaSeal)

contaSeal.saldo = 200
contaSeal.novo = 300
delete contaSeal.saldo

console.log("Seal:", contaSeal)

// Object.freeze()
const contaFreeze = { saldo: 100 }

Object.freeze(contaFreeze)

contaFreeze.saldo = 300

console.log("Freeze:", contaFreeze)