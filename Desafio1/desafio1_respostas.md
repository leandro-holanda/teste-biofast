**Respostas do desafio 1**

De acordo com o que foi relatado e com o código apresentado é possível ver algumas falhas. A seguir listarei os erros encontrados que fazem com que a auditoria quebre e as faturas sejam classificadas de forma errada:

- Em ```faturasProcessadas[i].status = 'aberto'``` o sinal de igualdade está errado, pois na linguagem utilizada quando querementos comparar valores utilizamos ```'==='```(três sinais de igualdade), isso faz com que a validação não funcione e atribua todos os status como 'aberto', mas como a sintaxe não está errada não é retornado erro algum.
- Em ```if (faturasProcessadas[i].status = 'aberto' ||
    faturasProcessadas[i].diasAtraso > 0)``` o operador lógico '```||```' utlizado esta errado pois ele respresenta 'OU', isso faz com que se uma das validações forem igual a True o objeto passe pela verificação. O operador lógico que deveria ser utilizado é ```&&``` pois ele representa 'E' fazendo com que as duas validações tenham que ser igual a True.
- Em ```var faturasProcessadas = listaFaturas;``` ele não esta copiando o array com seus valores, e sim criando uma referência, isso faz com que a fonte de dados real seja modificada e não uma auxiliar.


---

***CÓDIGO CORRETO***

```bash 
var taxaMulta = 0.02;

var faturas = [
        { id: 1, valor: 1000, diasAtraso: 5, status: 'aberto' },
        { id: 2, valor: 500, diasAtraso: 0, status: 'pago' },
        { id: 3, valor: 1200, diasAtraso: 10, status: 'aberto' }
    ];

    
    function aplicarMultas(listaFaturas) {
        var faturasProcessadas = [];

        for (var i = 0; i < listaFaturas.length; i++) {
            var fatura = { ...listaFaturas[i] };

            if (fatura.status === 'aberto' && fatura.diasAtraso > 0) {
                fatura.valor = fatura.valor + (fatura.valor * taxaMulta);
                fatura.multaAplicada = true;
            }
            faturasProcessadas.push(fatura);
        }

        return faturasProcessadas;
    }

var resultado = aplicarMultas(faturas);
```