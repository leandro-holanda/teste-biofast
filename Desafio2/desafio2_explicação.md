**Respostas do desafio 2**

De acordo com o problema apresentado e com o código desenvolvido, foi necessário aplicar algumas regras de negócio para gerar um relatório financeiro correto a partir dos pedidos retornados pela API.

A seguir explico as decisões tomadas e como cada regra foi implementada:

- O cálculo do valor total de cada pedido foi feito percorrendo todos os itens e somando o resultado de ```qtd * preco```. Isso garante que cada item contribua corretamente para o valor final do pedido.
  
- Para identificar se o pedido possui algum item da categoria ```'Serviço'```, foi feita uma verificação dentro da lista de itens. Caso exista pelo menos um item com essa categoria, o pedido automaticamente não pode receber desconto, independentemente das outras condições.

- A regra de desconto foi aplicada somente quando todas as condições são verdadeiras:
  - O pedido **não possui serviços**
  - O cliente pertence à região ```'SP'``` ou ```'RJ'```
  - O valor total do pedido é maior que ```2000```
  
  Quando essas condições são atendidas, é aplicado um desconto de 10% sobre o valor total.

- Para evitar efeitos colaterais e manter a integridade dos dados originais, foi utilizado o método ```map```, que cria um novo array com os dados transformados, sem alterar o array original de pedidos.
