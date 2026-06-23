// =========================================================
// BioWiki - search.js
// Busca em tempo real usando o índice gerado em search-data.js
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("search-input");
  const resultsBox = document.getElementById("search-results");

  if (!input || !resultsBox || typeof BIOWIKI_INDEX === "undefined") return;

  function normalizar(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // remove acentos
  }

  function renderizarResultados(lista) {
    if (lista.length === 0) {
      resultsBox.innerHTML = '<div class="search-result-empty">Nenhum animal encontrado.</div>';
      resultsBox.classList.remove("d-none");
      return;
    }

    resultsBox.innerHTML = lista
      .map(
        (item) => `
        <a href="${item.url}" class="search-result-item">
          <img src="${item.img}" alt="${item.nome}">
          <div>
            <div class="search-result-nome">${item.nome}</div>
            <div class="search-result-categoria">${item.categoria}</div>
          </div>
        </a>`
      )
      .join("");

    resultsBox.classList.remove("d-none");
  }

  function buscar(termo) {
    const termoNormalizado = normalizar(termo.trim());

    if (termoNormalizado === "") {
      resultsBox.classList.add("d-none");
      resultsBox.innerHTML = "";
      return;
    }

    const encontrados = BIOWIKI_INDEX.filter((item) =>
      normalizar(item.nome).includes(termoNormalizado) ||
      normalizar(item.categoria).includes(termoNormalizado)
    );

    renderizarResultados(encontrados);
  }

  input.addEventListener("input", function () {
    buscar(input.value);
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      const termoNormalizado = normalizar(input.value.trim());
      const encontrado = BIOWIKI_INDEX.find((item) =>
        normalizar(item.nome).includes(termoNormalizado)
      );
      if (encontrado) {
        window.location.href = encontrado.url;
      }
    }
  });

  // Fecha o dropdown ao clicar fora
  document.addEventListener("click", function (e) {
    if (!resultsBox.contains(e.target) && e.target !== input) {
      resultsBox.classList.add("d-none");
    }
  });
});
