document.addEventListener("DOMContentLoaded", () => {
  const inputBusca = document.querySelector('input[type="text"]');
  const botaoBusca = document.getElementById("botao-busca");
  const cardContainer = document.querySelector(".card-container");
  let linguagens = []; // Array para armazenar os dados do JSON
  // 1. Carregar os dados do JSON ao iniciar a página
  fetch("data.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Erro na rede: ${response.statusText}`);
      }
      return response.json();
    })
    .then((data) => {
      linguagens = data;
    })
    .catch((error) => {
      console.error("Falha ao carregar o arquivo data.json:", error);
      cardContainer.innerHTML =
        '<p style="text-align: center;">Não foi possível carregar os dados.</p>';
    });

  // 2. Função para criar e exibir os cards na tela
  function exibirCards(items) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores

    if (items.length === 0) {
      cardContainer.innerHTML =
        '<p style="text-align: center;">Nenhuma linguagem encontrada.</p>';
      return;
    }

    items.forEach((linguagem) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <h2>${linguagem.name}</h2>
        <p><strong>Ano de Criação:</strong> ${linguagem.anoCriacao}</p>
        <p>${linguagem.description}</p>
        <a href="${linguagem.link}" target="_blank" rel="noopener noreferrer">Saiba Mais</a>
      `;
      cardContainer.appendChild(card);
    });
  }

  // 3. Função para filtrar os resultados da busca
  function buscar() {
    const termoBusca = inputBusca.value.toLowerCase().trim();
    const resultados = linguagens.filter((linguagem) =>
      linguagem.name.toLowerCase().includes(termoBusca)
    );
    exibirCards(resultados);
  }

  // 4. Adicionar eventos de clique e teclado para acionar a busca
  botaoBusca.addEventListener("click", buscar);

  // Permite buscar pressionando "Enter" no campo de input
  inputBusca.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
      buscar();
    }
  });
});
