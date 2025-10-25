// --- Clases Padres (Superclases) ---
class Vehiculo {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
    arrancar() {
        return `El ${this.marca} ${this.modelo} ha arrancado.`;
    }
}

class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    comer() {
        return `${this.nombre} está comiendo.`;
    }
}

class Ropa {
    constructor(tipo) {
        this.tipo = tipo;
    }
    vestir() {
        return `Puedes vestir esta ${this.tipo}.`;
    }
}

class Flor {
    constructor(nombre) {
        this.nombre = nombre;
    }
    oler() {
        return `La ${this.nombre} tiene un aroma agradable.`;
    }
}

class Videojuego {
    constructor(titulo) {
        this.titulo = titulo;
    }
    jugar() {
        return `¡A jugar a ${this.titulo}!`;
    }
}

// --- Clase Hija (Subclase) ---
class CocheElectrico extends Vehiculo {
    constructor(marca, modelo, bateria) {
        super(marca, modelo);
        this.bateria = bateria;
    }
    cargar() {
        return `${this.modelo} está cargando la batería de ${this.bateria}%.`;
    }
    arrancar() {
        return `${super.arrancar()} (Es silencioso porque es eléctrico).`;
    }
}

// --- Creación de Instancias (Objetos) ---
const miCocheElectrico = new CocheElectrico('Audi', 'e-tron', 85);
const miMono = new Animal('Mono');
const miCamisa = new Ropa('Camisa');
const miTulipan = new Flor('Tulipán');
const miJuego = new Videojuego('Minecraft');
const miMoto = new Vehiculo('Vespa', 'PX'); // Instancia del padre puro