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

## Segunda camada — evolução e dificuldade adaptativa

- Cada conclusão de aula, treino, atividade ou música acrescenta evidência ao histórico da habilidade associada ao nível curricular. O histórico por habilidade é limitado aos 30 registros mais recentes; por exercício, aos 12 mais recentes.
- O resumo da habilidade considera as cinco tentativas mais recentes e mostra média, quantidade de tentativas e estado: em andamento, em desenvolvimento, reforçar ou dominado.
- Um conteúdo só é marcado como dominado após pelo menos cinco tentativas, média recente de 85% ou mais e as três tentativas mais recentes com pelo menos 80%. A classificação é informativa; não altera os desbloqueios legados.
- A dificuldade de cada exercício vai de 1 a 5. Começa no nível 3; resultado abaixo de 60% reduz um nível. Duas tentativas consecutivas com pelo menos 85% aumentam um nível. O limite é sempre 1–5.
- A habilidade geral pode recomendar começar um exercício em nível 2 quando a média recente estiver abaixo de 60%, ou nível 4 quando já estiver dominada e o exercício ainda não tiver histórico.
- O ajuste atua na velocidade (BPM) e no intervalo entre notas, sem reescrever os dados originais da atividade. Dificuldades menores usam andamento mais lento e mais tempo entre notas; dificuldades maiores fazem o contrário.
- A tela de recomendação mostra o progresso da habilidade e o nível do próximo desafio. O histórico é gravado junto ao estado local existente, sem conta, nuvem ou serviço externo.
- Os testes verificam regressão para exercício mais fácil, aumento gradual após consistência, critério de domínio e início facilitado para habilidade fraca.
- A adaptação de andamento e espaçamento está conectada às atividades práticas e aos treinos. Não altera a dificuldade do catálogo original, XP, estrelas ou regras de desbloqueio.

## Painel de evolução por habilidade

- A seção Formação agora apresenta um painel com um gráfico individual para cada um dos dez níveis de habilidades.
- Cada gráfico agrupa os resultados por dia e mostra a evolução da precisão ao longo das datas registradas; os dados vêm do histórico local de tentativas já usado pelo professor.
- Cada cartão mostra média dos cinco resultados mais recentes, quantidade de tentativas e situação: sem dados, em desenvolvimento, precisa de reforço, próxima do domínio ou habilidade dominada.
- A indicação “próxima do domínio” aparece a partir de três tentativas e média recente de pelo menos 75%; é apenas um aviso de proximidade. O domínio confirmado continua exigindo cinco tentativas, média recente de 85% e os três resultados mais recentes em pelo menos 80%.
- O painel é atualizado ao recarregar a interface após uma atividade concluída e não cria uma segunda fonte de progresso.
- O service worker foi atualizado para v31 para distribuir a nova interface também no uso offline.
- Os gráficos reaproveitam tanto o histórico de competências quanto as tentativas antigas já registradas em `learning.attempts`, evitando perder a evolução anterior à implantação do painel. Registros duplicados são deduplicados por atividade e data. Dias sem prática não são preenchidos artificialmente e níveis sem tentativas exibem uma orientação para começar.
