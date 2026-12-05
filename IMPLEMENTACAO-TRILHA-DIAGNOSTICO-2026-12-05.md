# Implementação — trilha de 10 níveis e diagnóstico de harmonia
**Data:** 5 de dezembro de 2026  
**Branch:** `audit/especificacao-curriculo-v1`  
**PR de revisão:** #4

## 1. Entregas desta etapa

### Trilha visual
- A aba Prática/Formação agora apresenta dez cartões de nível.
- Cada cartão informa objetivo, etapa legada de origem, estado de desbloqueio e progresso calculado.
- Cada nível abre uma tela própria com suas aulas, exercícios e músicas relacionadas.
- A estrutura original de oito etapas continua disponível em uma seção recolhível.
- O desbloqueio continua respeitando as oito etapas antigas nesta fase; os dez níveis ainda não substituem o mecanismo legado.

### Aulas l4 e l5
- `l4 — Furos graves 1 · 2 · 3` e `l5 — Furos agudos 7 · 8 · 9` voltaram a aparecer no caminho de aprendizagem.
- Foram listadas como atividades complementares da Etapa 1 e incluídas no conteúdo do Nível 2.
- Não foram adicionadas à lista obrigatória usada para concluir retroativamente a Etapa 1. Assim, alunos que já a concluíram não perdem seu estado nem são rebaixados.

### Diagnóstico de harmonia e posições
- Foi adicionado o exercício `d9`, uma frase blues em Sol na 2ª posição de uma gaita em Dó.
- O diagnóstico apresenta três perguntas sobre tonalidade da 2ª posição, relação de quinta justa e progressão I–IV–V.
- A prova prática e o questionário são armazenados separadamente em `learning.diagnostics.harmonyPositions`.
- A pontuação complementar combina 70% da execução prática e 30% do questionário teórico.
- Quando a evidência complementar fica abaixo de 65%, a recomendação de entrada não salta além da etapa legada 4, que contém harmonia e posições.
- A recomendação nunca reduz o acesso já liberado: o valor legado de `S.skip` é preservado pelo maior valor entre o desbloqueio antigo e a nova recomendação.

## 2. Migração e preservação de dados

O novo módulo `gaita-curriculum.js` implementa `migrateState`:
- clona o estado em vez de modificar o objeto de origem;
- adiciona apenas `learning.curriculum.schemaVersion` e `progressMode`;
- preserva todos os campos legados e desconhecidos;
- é idempotente;
- não cria uma segunda cópia concorrente de XP, estrelas ou progresso por nível.

O progresso dos cartões é derivado em leitura a partir de `done`, `best`, `th` e registros de músicas. Não há migração destrutiva nem substituição de IDs antigos. Os critérios de conclusão e desbloqueio das oito etapas permanecem inalterados.

## 3. Testes automatizados

Incluídos/atualizados:
- cobertura de todos os dez níveis e das oito etapas de origem;
- associação de l4/l5 ao Nível 2;
- derivação de progresso a partir de dados legados;
- preservação de campos antigos e desconhecidos;
- migração sem mutação e idempotente;
- regra de três estrelas para o repertório do Nível 10;
- presença da atividade d9 e do questionário;
- integração da nova tela de níveis;
- preservação da navegação sem voo do mascote.

**GitHub Actions:** workflow “Testes do Gaita Bem-te-vi”, run #100, concluído com sucesso. O passo `npm test` passou.

## 4. Limites e validações pendentes

- Não foi realizado teste manual em aparelho Android nesta sessão.
- A execução real do d9 depende de microfone, gaita afinada e ambiente com pouco ruído.
- O reconhecimento atual compara alturas convertidas para semitons; ainda não valida medição física do fluxo de ar.
- O progresso visual dos níveis é derivado do histórico legado; os critérios formais de domínio continuam sendo os das etapas originais.
- A integração não ativa nuvem nem sincronização multiaparelho.

## 5. Próxima evolução recomendada

Após revisão e integração desta etapa:
1. testar d9 com gaitas e microfones reais;
2. revisar o mapeamento de competências com professores/músicos;
3. definir critérios de domínio independentes para cada novo nível;
4. somente então migrar o desbloqueio formal de oito etapas para dez níveis, mantendo uma migração reversível e testes com cópias reais de backup.
