// Base
class Veiculo {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    // Metodo
    mover() {
        throw new Error("Método 'mover' deve ser implementado pelas subclasses");
    }

    exibirInfo() {
        console.log(`Veículo: ${this.marca} ${this.modelo}`);
    }
}

// Sub-classes primarias
class Carro extends Veiculo {
    constructor(marca, modelo, portas) {
        super(marca, modelo);
        this.portas = portas;
    }

    mover() {
        console.log(`${this.marca} ${this.modelo} está andando na estrada.`);
    }
}

// Sub-classes secundarias
class Bicicleta extends Veiculo {
    constructor(marca, modelo, tipo) {
        super(marca, modelo);
        this.tipo = tipo;
    }

    mover() {
        console.log(`${this.marca} ${this.modelo} está pedalando na ciclovia.`);
    }
}

// Criando arvore de objetos
const carro1 = new Carro("Toyota", "Corolla", 4);
const carro2 = new Carro("Honda", "Civic", 2);
const bicicleta1 = new Bicicleta("Caloi", "Mountain Bike", "Esportiva");

// Usando os objetos
carro1.exibirInfo();
carro1.mover();

carro2.exibirInfo();
carro2.mover();

bicicleta1.exibirInfo();
bicicleta1.mover();