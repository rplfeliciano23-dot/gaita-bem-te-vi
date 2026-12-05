# Implementação — professor inteligente adaptativo

Data: 2026-12-05

## Objetivo

Usar as evidências de aprendizagem já armazenadas nos dez níveis para indicar uma próxima atividade útil, com justificativa visível e abertura direta do exercício no aplicativo.

## Funcionamento

- Novo módulo local `gaita-teacher.js`, sem serviço externo, chave de API ou envio de dados.
- Analisa as atividades, aulas e músicas cadastradas nos dez níveis, limitando as sugestões às etapas legadas já liberadas.
- Considera a tentativa mais recente registrada em `learning.attempts`, os melhores resultados em `best`, estrelas em `th`/`done` e os prazos de revisão em `learning.reviews`.
- Prioridade: revisão vencida; em seguida, desempenho recente abaixo de 80%; depois, conteúdo ainda não praticado; por fim, atividade para consolidação.
- Agrupa resultados baixos por área de habilidade para identificar dificuldades recorrentes.
- Mostra no detalhe de cada nível um cartão “Professor inteligente” com atividade, nível, área, motivo da recomendação e último resultado conhecido.
- O botão abre a aula, exercício ou música recomendada usando os fluxos que já existem no aplicativo.

## Segurança e preservação

- O módulo é determinístico e executado localmente; não é um chatbot nem usa IA generativa.
- Não modifica XP, estrelas, tentativas, calibração ou desbloqueios.
- Não cria um segundo sistema de progresso: lê os registros existentes.
- Não recomenda conteúdos de etapas acima do limite liberado.
- A migração de dados existente permanece inalterada.
- Nenhuma animação de voo do mascote foi adicionada.

## Testes adicionados

`teacher.test.cjs` cobre priorização de dificuldade, revisão vencida, sugestão quando ainda não há histórico e respeito ao limite de desbloqueio. O teste foi incluído na sequência `npm test`.

Também foi feita verificação de sintaxe do JavaScript inline da página e execução isolada do motor com cenários de dificuldade, revisão e etapa bloqueada. Ainda é necessário aguardar/confirmar o workflow do GitHub Actions e validar a experiência visual e abertura de atividades em Android real.

## Limitações conhecidas

A qualidade das recomendações depende dos resultados que o app já consegue medir e registrar. O professor não mede fluxo de ar fisicamente, não escuta gravações externas nem separa instrumentos de um MP3. As áreas de habilidade são associadas ao mapa curricular atual e podem ser refinadas com mais evidências pedagógicas.
