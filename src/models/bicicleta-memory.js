class Bicicleta {
  constructor(codigo, color, modelo, ubicacion = [0, 0]) {
    this.codigo = codigo;
    this.color = color;
    this.modelo = modelo;
    this.ubicacion = ubicacion;
  }

  toJSON() {
    return {
      codigo: this.codigo,
      color: this.color,
      modelo: this.modelo,
      ubicacion: this.ubicacion
    };
  }

  static create(codigo, color, modelo, ubicacion) {
    const bici = new Bicicleta(codigo, color, modelo, ubicacion);
    Bicicleta.allBicis.push(bici);
    return bici;
  }

  static all() {
    return Bicicleta.allBicis;
  }

  static findByCode(codigo) {
    return Bicicleta.allBicis.find((bici) => bici.codigo === Number(codigo));
  }

  static removeByCode(codigo) {
    const index = Bicicleta.allBicis.findIndex((bici) => bici.codigo === Number(codigo));
    if (index === -1) {
      return null;
    }
    const [deleted] = Bicicleta.allBicis.splice(index, 1);
    return deleted;
  }
}

Bicicleta.allBicis = [];

module.exports = Bicicleta;
