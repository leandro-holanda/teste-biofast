const pedidoOriginal = {
    id: 'IMP-001',
    cliente: 'João',
    data: '2026-04-20',
    parametrosTecnicos: {
    tecnologia: 'FDM',
    filamento: { tipo: 'PLA', cor: 'Branco' },
    tempoHoras: 12
    },
    status: 'concluido'
};
function clonarPedido(pedido, novoCliente, novoId) {
    const novoPedido = JSON.parse(JSON.stringify(pedido));    
    
    novoPedido.id = novoId;
    novoPedido.cliente = novoCliente;
    novoPedido.status = 'pendente';
    novoPedido.data = '2026-04-27';
    return novoPedido;
}
const copia = clonarPedido(pedidoOriginal, 'Maria', 'IMP-002');
// Maria quis a peça preta
copia.parametrosTecnicos.filamento.cor = 'Preto';
// LOG DO ERRO:
console.log("Cor no pedido original: " +
pedidoOriginal.parametrosTecnicos.filamento.cor);
// Imprime "Preto" (ERRO! O original deveria continuar Branco)