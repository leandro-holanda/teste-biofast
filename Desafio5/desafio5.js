// Simulador de API externa (Não altere esta função)
function buscarDetalhesGrao(idGrao) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: idGrao,
        classificacao: "Especial",
        notas: "Caramelo e Nozes",
      });
    }, 1500);
  });
}

// Função que precisa ser corrigida
async function processarLotes(listaIds) {
  console.log("Iniciando requisições para a API...");

  const lotesProcessados = await Promise.all(
    listaIds.map(async (id) => {
      const detalhes = await buscarDetalhesGrao(id);
      return detalhes;
    })
  );

  console.log("Processamento concluído!");
  return lotesProcessados;
}

const idsDosLotes = [1045, 1046, 1047];

processarLotes(idsDosLotes).then((resultado) => {
  console.log("Resultado Final:", resultado);
});