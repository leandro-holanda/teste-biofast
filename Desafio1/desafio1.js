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