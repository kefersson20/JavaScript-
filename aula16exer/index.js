// Data futura (exemplo)
const dataFutura = new Date("2026-12-31 23:59:59");

// 1. Função para calcular o tempo restante
function calcularTempoRestante(dataFutura) {
  const agora = new Date();
  const diferenca = dataFutura - agora;

  if (diferenca <= 0) {
    return null;
  }

  const segundos = Math.floor((diferenca / 1000) % 60);
  const minutos = Math.floor((diferenca / 1000 / 60) % 60);
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

  return { dias, horas, minutos, segundos };
}

// 2. Função para atualizar o temporizador na tela
function atualizarTemporizador() {
  const tempo = calcularTempoRestante(dataFutura);
  const temporizador = document.getElementById("temporizador");

  if (!tempo) {
    temporizador.innerHTML = "⏰ Tempo encerrado!";
    clearInterval(intervalo);
    return;
  }

  temporizador.innerHTML = `
    ${tempo.dias} dias |
    ${tempo.horas} horas |
    ${tempo.minutos} minutos |
    ${tempo.segundos} segundos
  `;
}

// 3. Atualiza a cada segundo
const intervalo = setInterval(atualizarTemporizador, 1000);

// Atualiza imediatamente ao carregar
atualizarTemporizador();

