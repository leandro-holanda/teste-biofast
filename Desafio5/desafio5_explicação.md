***Desafio 5***

Ao analisar o comportamento do código, é possível identificar dois problemas principais relacionados ao uso de funções assíncronas, isso faz com que sempre retorne um Promise, mas como elas não foram resolvidas ainda isso faz com que ela retorne ```Promise { <pending> }```, já o problema de processamento concluído aparecer antes mesmo da API responder se deve ao fato de o ```console.log("Processamento concluído!");```  não estar esperando as promices serem concluídas.


***Código corrigido***
``` bash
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
```

Para resolver isso eu utilizei o Promise.all que é uma função javascript que serve para aguarda todas as Promises serem concluídas.

***Pergunta 3 - Resposta***

Nesse caso eu usaria a o metodo 'FOR ... OF', pois o await dentro do for...of faz com que cada requisição espere a anterior terminar, garantindo uma chamada por vez.