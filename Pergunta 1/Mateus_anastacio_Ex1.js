
  document.addEventListener("DOMContentLoaded", function () {
    const botao = document.querySelector("button");

    botao.addEventListener("click", function (event) {
      event.preventDefault();

      const nome = document.getElementById("Nome").value.trim();
      const experiencia = Number(document.getElementById("Experiencia").value);
      const salario = Number(document.getElementById("Salario").value);
      let cargo = "";

      if (!nome || experiencia < 0 || salario <= 0) {
        document.getElementById("Resultado").textContent =
          "Por favor, preencha todos os campos corretamente!";
        return;
      }

      let bonusPercentual = 0;

      if (experiencia <= 2) {
        bonusPercentual = 0;
        cargo = "Júnior";
      } else if (experiencia > 2 && experiencia < 5) {
        bonusPercentual = 0.10;
        cargo = "Pleno";
      } else if (experiencia >= 5) {
        bonusPercentual = 0.25;
        cargo = "Sênior";
      }

      const bonus = salario * bonusPercentual;
      const salarioFinal = salario + bonus;

      document.getElementById("Resultado").innerHTML = `
        Candidato: <strong>${nome}</strong><br>
        Experiência: <strong>${experiencia}</strong> anos<br>
        Cargo: <strong>${cargo}</strong><br>
        Salário Base: <strong>R$ ${salario.toFixed(2)}</strong><br>
        Bônus: <strong>R$ ${bonus.toFixed(2)} (${(bonusPercentual * 100).toFixed(0)}%)</strong><br>
        <hr>
        <strong>Salário Final: R$ ${salarioFinal.toFixed(2)}</strong>
      `;
    });
  });
