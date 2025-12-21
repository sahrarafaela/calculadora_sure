const qtdEl = document.getElementById("qtd");
const casasEl = document.getElementById("casas");
const totalEl = document.getElementById("total");
const resultadoEl = document.getElementById("resultado");

function renderCasas() {
  const qtd = Number(qtdEl.value);
  casasEl.innerHTML = "";

  for (let i = 1; i <= qtd; i++) {
    casasEl.innerHTML += `
      <label>Odd Casa ${i}:</label>
      <input type="number" step="0.01" class="odd" placeholder="Ex: 2.00">

      <label>Valor apostado na Casa ${i}:</label>
      <input type="number" step="0.01" class="valor" placeholder="Ex: 50">
    `;
  }

  addListeners();
  calcular();
}

function addListeners() {
  document.querySelectorAll("input").forEach(el => {
    el.addEventListener("input", () => {


      if (el.classList.contains("valor")) {
        totalEl.value = "";
      }

 
      if (el.id === "total") {
        document.querySelectorAll(".valor").forEach(v => v.value = "");
      }

      calcular();
    });
  });
}

function calcular() {
  const odds = [...document.querySelectorAll(".odd")].map(o => Number(o.value));
  const valores = [...document.querySelectorAll(".valor")].map(v => Number(v.value));
  const total = Number(totalEl.value);

  if (odds.some(o => !o || o <= 0)) {
    resultadoEl.innerHTML = "Informe todas as odds.";
    return;
  }

  const somaInversos = odds.reduce((acc, o) => acc + (1 / o), 0);
  let apostas = [];


  if (total > 0) {
    apostas = odds.map(o => (total * (1 / o)) / somaInversos);
  }

  else {
    const idx = valores.findIndex(v => v > 0);
    if (idx === -1) {
      resultadoEl.innerHTML = "Informe o valor total ou o valor de uma casa.";
      return;
    }

    const retornoBase = valores[idx] * odds[idx];
    apostas = odds.map(o => retornoBase / o);
  }

  const gastoTotal = apostas.reduce((a, b) => a + b, 0);
  const retorno = apostas[0] * odds[0];
  const lucro = retorno - gastoTotal;
  const roi = (lucro / gastoTotal) * 100;

  resultadoEl.innerHTML = `
    <strong>Distribuição:</strong><br>
    ${apostas.map((v, i) => `Casa ${i + 1}: <span class="highlight">R$ ${v.toFixed(2)}</span>`).join("<br>")}
    <br><br>
    <strong>Total Apostado:</strong> R$ ${gastoTotal.toFixed(2)}<br>
    <strong>Retorno:</strong> R$ ${retorno.toFixed(2)}<br>
    <strong>Lucro:</strong> 
    <span class="highlight">R$ ${lucro.toFixed(2)}</span> (${roi.toFixed(2)}%)
  `;
}

qtdEl.addEventListener("change", () => {
  totalEl.value = "";
  renderCasas();
});

// Inicial
renderCasas();
