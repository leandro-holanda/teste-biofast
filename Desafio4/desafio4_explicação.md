***Desafio 4***

Ao analisar o codigo é possível identificar um erro em: 
```
    const novoPedido = { ...pedido };
```
Isso  se deve pelo fato operador spread só copiar propriedade primitivas, não objetos aninhados. Então o objeto parametrosTecnicos (e tudo dentro dele) não é duplicado, apenas referenciado, e isso acaba afetando o pedido feito anteriormente

***Código correto***

``` bash
function clonarPedido(pedido, novoCliente, novoId) {
    const novoPedido = JSON.parse(JSON.stringify(pedido));    
    
    novoPedido.id = novoId;
    novoPedido.cliente = novoCliente;
    novoPedido.status = 'pendente';
    novoPedido.data = '2026-04-27';
    return novoPedido;
}
```

Para resolver isso eu fiz uma cópia profunda (deep copy) do objeto, garantindo que todos os níveis sejam duplicados.