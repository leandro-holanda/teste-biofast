# TESTE BIOFAST

Repositório contendo a resolução dos desafios técnicos propostos, abordando conceitos de JavaScript, lógica de programação, manipulação de dados e boas práticas de desenvolvimento.

---

## Estrutura do Projeto

### Desafio 1
- [Explicação](./Desafio1/desafio1_respostas.md)
- [Código](./Desafio1/desafio1.js)

---

### Desafio 2
- [Explicação](./Desafio2/desafio2_explicação.md)
- [Código](./Desafio2/desafio2.js)

---

### Desafio 3
- [Explicação](./Desafio3/desafio3_resposta.md)

---

### Desafio 4
- [Explicação](./Desafio4/desafio4_explicação.md)
- [Código](./Desafio4/desafio4.js)

---

### Desafio 5
- [Explicação](./Desafio5/desafio5_explicação.md)
- [Código](./Desafio5/desafio5.js)



## Como executar os códigos

Certifique-se de ter o Node.js instalado e execute:

```bash
node caminho/do/arquivo.js
```

### Respostas

1. Qual foi o maior desafio ou a parte mais confusa de entender nas regras de
negócio deste teste?
2. Se a lista de faturas/pedidos do sistema no Desafio 2 não tivesse 3 itens,
mas sim 50.000, o seu código atual continuaria performático? O que você
mudaria nele?
3. No Desafio 5 como você melhoria o codigo para o caso de termos muitos
lotes (exemplo: 100) a serem consultados assincronamente mas a API
externa tem um limite de somente 10 simultaneamente?
4. Qual trecho do seus códigos você acha que poderia ser escrito de uma forma
melhor ou mais elegante, mas você preferiu focar em fazer funcionar agora?

1- O ponto mais sensível foi interpretar corretamente as regras de negócio, principalmente quando existem exceções que anulam outras regras, como no desafio 2.

2- Do jeito atual, ele ainda funcionaria, mas não seria o mais performático possível, para superar isso eu fazeria tudo em um único loop 

3- Eu usaria uma fila para gerenciar isso. 

4- Existem formas melhores que escrever esses códigos, no entanto eu optei por escrever da maneira mais tradicional, já que minha prioridade foi demonstrar que eu consigo interpretar os códigos e ler as regras de negócio.