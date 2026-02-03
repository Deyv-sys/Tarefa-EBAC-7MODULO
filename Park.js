class Parquimetro {
  constructor(valorInserido) {
    this.valorInserido = valorInserido;
    this.tempo = 0;
    this.troco = 0;
  }

  calcularTempoETroco() {
    if (this.valorInserido < 1.00) {
      return "Valor insuficiente";
    } else if (this.valorInserido >= 3.00) {
      this.tempo = 120;
      this.troco = (this.valorInserido - 3.00).toFixed(2);
    } else if (this.valorInserido >= 1.75) {
      this.tempo = 60;
      this.troco = (this.valorInserido - 1.75).toFixed(2);
    } else if (this.valorInserido >= 1.00) {
      this.tempo = 30;
      this.troco = (this.valorInserido - 1.00).toFixed(2);
    }
    return `Tempo: ${this.tempo} minutos. Troco: R$${this.troco}`;
  }
}

// Exemplo de uso:
const valorUsuario = parseFloat(prompt("Informe o valor para o parquímetro:"));
const parquimetro = new Parquimetro(valorUsuario);
alert(parquimetro.calcularTempoETroco());