// Desafio 4 - Protótipos

const Veiculo = {
  acelerar() {
    console.log("O veículo está acelerando")
  }
}

const Carro = Object.create(Veiculo)

Carro.modelo = "Fusca"

console.log("Modelo:", Carro.modelo)

Carro.acelerar()