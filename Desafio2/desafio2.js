const pedidos = [
    {
            id: 'P001',
            cliente: { nome: 'Empresa Alpha', regiao: 'SP' },
            itens: [
            { nome: 'Licença Base', categoria: 'Software', qtd: 2, preco: 1500
            },
            { nome: 'Suporte', categoria: 'Serviço', qtd: 1, preco: 500 }
            ]
        },
        {
            id: 'P002',
            cliente: { nome: 'Tech Beta', regiao: 'MG' },
            itens: [
            { nome: 'Módulo CRM', categoria: 'Software', qtd: 1, preco: 3000 }
            ]
        },
            {
            id: 'P003',
            cliente: { nome: 'Indústria Gama', regiao: 'RJ' },
            itens: [
            { nome: 'Hardware Auth', categoria: 'Hardware', qtd: 5, preco: 600
            }
            ]
        }
];

function gerarRelatorios(pedidos) {
  return pedidos.map((pedido) => {
    let valorTotal = 0;
    for (let i = 0; i < pedido.itens.length; i++) {
      const item = pedido.itens[i];
      valorTotal += item.qtd * item.preco;
    }

    let temServico = false;
    for (let i = 0; i < pedido.itens.length; i++) {
      if (pedido.itens[i].categoria === 'Serviço') {
        temServico = true;
        break;
      }
    }

    let valorFinal = valorTotal;
    let teveDesconto = false;

    if (
      !temServico &&
      (pedido.cliente.regiao === 'SP' || pedido.cliente.regiao === 'RJ') &&
      valorTotal > 2000
    ) {
      valorFinal = valorTotal * 0.9; 
      teveDesconto = true;
    }

    return {
      idPedido: pedido.id,
      nomeCliente: pedido.cliente.nome,
      valorTotalFinal: valorFinal,
      teveDesconto: teveDesconto
    };
  });
}

const resultado = gerarRelatorios(pedidos);