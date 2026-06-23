// =========================================================
// BioWiki - script.js
// Lógica do carrossel de curiosidades na página inicial
// =========================================================

const curiosidades = [
  {
    titulo: "O polvo possui três corações.",
    texto: "Dois corações bombeiam sangue para as guelras e o terceiro para o resto do corpo. Além disso, ele é um dos invertebrados mais inteligentes do mundo.",
    imagem: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=900&q=80"
  },
  {
    titulo: "A tartaruga marinha pode viver mais de 100 anos.",
    texto: "Algumas espécies de tartarugas marinhas atingem mais de um século de vida e percorrem milhares de quilômetros durante a migração.",
    imagem: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=900&q=80"
  },
  {
    titulo: "O tubarão-branco pode detectar uma gota de sangue a quilômetros de distância.",
    texto: "Seu olfato extremamente sensível permite identificar presas mesmo em águas profundas e escuras.",
    imagem: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=900&q=80"
  }
];

let indiceAtual = 0;

function atualizarCuriosidade() {
  const atual = curiosidades[indiceAtual];

  const titulo = document.getElementById("titulo-curiosidade");
  const texto = document.getElementById("texto-curiosidade");
  const imagem = document.getElementById("img-curiosidade");

  if (!titulo || !texto || !imagem) return;

  titulo.textContent = atual.titulo;
  texto.textContent = atual.texto;
  imagem.src = atual.imagem;

  const anterior = curiosidades[(indiceAtual - 1 + curiosidades.length) % curiosidades.length];
  const proxima = curiosidades[(indiceAtual + 1) % curiosidades.length];

  const imgEsquerda = document.getElementById("img-side-left");
  const imgDireita = document.getElementById("img-side-right");

  if (imgEsquerda) imgEsquerda.src = anterior.imagem;
  if (imgDireita) imgDireita.src = proxima.imagem;
}

function proximaCuriosidade() {
  indiceAtual = (indiceAtual + 1) % curiosidades.length;
  atualizarCuriosidade();
}

function curiosidadeAnterior() {
  indiceAtual = (indiceAtual - 1 + curiosidades.length) % curiosidades.length;
  atualizarCuriosidade();
}

document.addEventListener("DOMContentLoaded", atualizarCuriosidade);
