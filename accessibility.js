// =========================================================
// BioWiki - accessibility.js
// Painel de acessibilidade: modo claro/escuro e tamanho de fonte
// Preferências salvas no navegador (localStorage)
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

  // ---------- Cria o botão flutuante e o painel ----------
  const botao = document.createElement("button");
  botao.className = "acc-button";
  botao.setAttribute("aria-label", "Abrir opções de acessibilidade");
  botao.innerHTML = "&#9881;"; // ícone de engrenagem
  document.body.appendChild(botao);

  const painel = document.createElement("div");
  painel.className = "acc-panel d-none";
  painel.innerHTML = `
    <h4>Acessibilidade</h4>

    <div class="acc-row">
      <span>Modo escuro</span>
      <div id="acc-dark-toggle" class="acc-toggle-switch"></div>
    </div>

    <div class="acc-row">
      <span>Tamanho da fonte</span>
      <div class="acc-btn-group">
        <button class="acc-mini-btn" id="acc-font-decrease" aria-label="Diminuir fonte">A-</button>
        <button class="acc-mini-btn" id="acc-font-increase" aria-label="Aumentar fonte">A+</button>
      </div>
    </div>

    <button class="acc-reset-btn" id="acc-reset">Restaurar padrão</button>
  `;
  document.body.appendChild(painel);

  // ---------- Referências ----------
  const darkToggle = document.getElementById("acc-dark-toggle");
  const btnAumentar = document.getElementById("acc-font-increase");
  const btnDiminuir = document.getElementById("acc-font-decrease");
  const btnReset = document.getElementById("acc-reset");

  const TAMANHOS = ["normal", "fonte-grande", "fonte-extra-grande"];

  // ---------- Abrir/fechar painel ----------
  botao.addEventListener("click", function () {
    painel.classList.toggle("d-none");
  });

  document.addEventListener("click", function (e) {
    if (!painel.contains(e.target) && e.target !== botao) {
      painel.classList.add("d-none");
    }
  });

  // ---------- Modo escuro ----------
  function aplicarModoEscuro(ativo) {
    document.body.classList.toggle("modo-escuro", ativo);
    darkToggle.classList.toggle("active", ativo);
    localStorage.setItem("biowiki-modo-escuro", ativo ? "1" : "0");
  }

  darkToggle.addEventListener("click", function () {
    const ativo = !document.body.classList.contains("modo-escuro");
    aplicarModoEscuro(ativo);
  });

  // ---------- Tamanho da fonte ----------
  function aplicarTamanhoFonte(tamanho) {
    document.body.classList.remove("fonte-grande", "fonte-extra-grande");
    if (tamanho !== "normal") {
      document.body.classList.add(tamanho);
    }
    localStorage.setItem("biowiki-fonte", tamanho);
  }

  btnAumentar.addEventListener("click", function () {
    let atual = localStorage.getItem("biowiki-fonte") || "normal";
    let indice = TAMANHOS.indexOf(atual);
    if (indice < TAMANHOS.length - 1) indice++;
    aplicarTamanhoFonte(TAMANHOS[indice]);
  });

  btnDiminuir.addEventListener("click", function () {
    let atual = localStorage.getItem("biowiki-fonte") || "normal";
    let indice = TAMANHOS.indexOf(atual);
    if (indice > 0) indice--;
    aplicarTamanhoFonte(TAMANHOS[indice]);
  });

  // ---------- Restaurar padrão ----------
  btnReset.addEventListener("click", function () {
    aplicarModoEscuro(false);
    aplicarTamanhoFonte("normal");
  });

  // ---------- Carregar preferências salvas ----------
  const modoEscuroSalvo = localStorage.getItem("biowiki-modo-escuro") === "1";
  const fonteSalva = localStorage.getItem("biowiki-fonte") || "normal";

  aplicarModoEscuro(modoEscuroSalvo);
  aplicarTamanhoFonte(fonteSalva);
});
