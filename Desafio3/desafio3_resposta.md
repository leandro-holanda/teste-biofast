**Respostas do desafio 3**

Ao analisar o cenário proposto, o principal problema é garantir que o script possa ser reiniciado sem reprocessar dados já atualizados, evitando duplicidade e inconsistência no banco.

Para resolver isso existem várias maneiras, as maneiras que pensei para resolver esse problema foi criando uma tabela em um banco de dados que esta relacionada com os clientes e possui um campo para marcar que ja foi atualizada e a outra maneira foi inserir um condição no script que caso a aplicação trave ou pare por algum motivo seja criado um arquivo .json com os dados e id do ultimo cliente atualizado, permitindo assim ter um ponto que partida ao reiniciar o script.
