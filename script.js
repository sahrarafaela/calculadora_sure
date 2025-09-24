    const odd1El = document.getElementById("odd1");
    const odd2El = document.getElementById("odd2");
    const totalEl = document.getElementById("total");
    const valor1El = document.getElementById("valor1");
    const valor2El = document.getElementById("valor2");
    const resultadoEl = document.getElementById("resultado");

    function calcular() {
      let odd1 = parseFloat(odd1El.value);
      let odd2 = parseFloat(odd2El.value);
      let total = parseFloat(totalEl.value);
      let valor1 = parseFloat(valor1El.value);
      let valor2 = parseFloat(valor2El.value);

      if (!odd1 || !odd2) {
        resultadoEl.innerHTML = `<span style="color:red">Informe as odds.</span>`;
        return;
      }

      let retorno, lucro, roi, gastoTotal;

      // Caso 1: valor total informado
      if (!isNaN(total) && total > 0) {
        let inv1 = total * (1 / odd1) / ((1 / odd1) + (1 / odd2));
        let inv2 = total - inv1;

        retorno = inv1 * odd1;
        lucro = retorno - total;
        roi = (lucro / total) * 100;

        resultadoEl.innerHTML = `
          <strong>Distribuição:</strong><br>
          Casa 1: <span class="highlight">R$ ${inv1.toFixed(2)}</span><br>
          Casa 2: <span class="highlight">R$ ${inv2.toFixed(2)}</span><br><br>
          <strong>Total Apostado:</strong> R$ ${total.toFixed(2)}<br>
          <strong>Retorno:</strong> R$ ${retorno.toFixed(2)}<br>
          <strong>Lucro:</strong> <span class="highlight">R$ ${lucro.toFixed(2)}</span> (${roi.toFixed(2)}%)
        `;
        return;
      }

      // Caso 2: valor 1 informado
      if (!isNaN(valor1) && valor1 > 0 && (isNaN(valor2) || valor2 <= 0)) {
        valor2 = (valor1 * odd1) / odd2;
        gastoTotal = valor1 + valor2;
        retorno = valor1 * odd1;
        lucro = retorno - gastoTotal;
        roi = (lucro / gastoTotal) * 100;

        resultadoEl.innerHTML = `
          <strong>Aposta Casa 1:</strong> R$ ${valor1.toFixed(2)}<br>
          <strong>Aposta Casa 2:</strong> <span class="highlight">R$ ${valor2.toFixed(2)}</span><br><br>
          <strong>Total Apostado:</strong> R$ ${gastoTotal.toFixed(2)}<br>
          <strong>Retorno:</strong> R$ ${retorno.toFixed(2)}<br>
          <strong>Lucro:</strong> <span class="highlight">R$ ${lucro.toFixed(2)}</span> (${roi.toFixed(2)}%)
        `;
        return;
      }

      // Caso 3: valor 2 informado
      if (!isNaN(valor2) && valor2 > 0 && (isNaN(valor1) || valor1 <= 0)) {
        valor1 = (valor2 * odd2) / odd1;
        gastoTotal = valor1 + valor2;
        retorno = valor2 * odd2;
        lucro = retorno - gastoTotal;
        roi = (lucro / gastoTotal) * 100;

        resultadoEl.innerHTML = `
          <strong>Aposta Casa 1:</strong> <span class="highlight">R$ ${valor1.toFixed(2)}</span><br>
          <strong>Aposta Casa 2:</strong> R$ ${valor2.toFixed(2)}<br><br>
          <strong>Total Apostado:</strong> R$ ${gastoTotal.toFixed(2)}<br>
          <strong>Retorno:</strong> R$ ${retorno.toFixed(2)}<br>
          <strong>Lucro:</strong> <span class="highlight">R$ ${lucro.toFixed(2)}</span> (${roi.toFixed(2)}%)
        `;
        return;
      }

      resultadoEl.innerHTML = `<span style="color:yellow">Informe o valor total ou o valor de uma das casas.</span>`;
    }

    // Quando digitar em "total", limpa casas
    totalEl.addEventListener("input", () => {
      if (totalEl.value) {
        valor1El.value = "";
        valor2El.value = "";
      }
      calcular();
    });

    // Quando digitar em casa 1 ou 2, limpa total
    valor1El.addEventListener("input", () => {
      if (valor1El.value) totalEl.value = "";
      calcular();
    });

    valor2El.addEventListener("input", () => {
      if (valor2El.value) totalEl.value = "";
      calcular();
    });

    // Odds sempre recalculam
    [odd1El, odd2El].forEach(el => {
      el.addEventListener("input", calcular);
    });

    calcular(); // inicial