# Especificação funcional — Gaita Bem-te-vi
**Versão:** 1.0 — planejamento  
**Data:** 5 de dezembro de 2026  
**Plataformas-alvo:** PWA instalável e aplicativo Android

## 1. Visão do produto

O Gaita Bem-te-vi será um professor digital especializado em gaita de boca. Deverá ensinar fundamentos, teoria, técnica, leitura de tablatura, ritmo, repertório, percepção auditiva e performance. A experiência deverá apresentar uma nota, demonstrar como executá-la, ouvir o aluno, comparar o resultado, explicar erros e sugerir o próximo exercício.

A referência de qualidade é o fluxo de aprendizagem adaptativa do Yousician, mas o produto, conteúdo, identidade, aulas, áudio e interface serão próprios e especializados em gaita.

## 2. Princípios obrigatórios

- Preservar as cinco áreas atuais: Início, Teoria, Prática, Músicas e Ajustes.
- Evoluir por módulos independentes, com testes antes da integração.
- Não apagar nem renomear IDs, conteúdos ou dados legados sem migração explícita.
- Manter o afinador, calibração, mapa de furos, músicas importadas, favoritos, histórico e backup.
- Não usar voo do mascote como transição entre telas.
- Diferenciar demonstração sintetizada, sample real, nota reconhecida e acerto validado.
- Se o áudio não tiver confiança suficiente, informar que não foi possível identificar em vez de inventar um erro.
- Permitir prática livre, repetição e ajuste de velocidade sem penalização.

## 3. Navegação principal

A barra inferior terá cinco destinos permanentes:

1. Início.
2. Teoria.
3. Prática.
4. Músicas.
5. Ajustes.

Telas de execução, detalhe de aula, afinador, rotina, diário, detalhes de etapa e resultados serão páginas internas/sobreposições com histórico de navegação e botão voltar consistente. A navegação não poderá reintroduzir o voo do mascote.

## 4. Especificação por tela

### A. Início

#### A1. Painel inicial
Exibir mascote, saudação, nível de XP, etapa pedagógica atual, barra de XP, sequência de dias, meta diária, botão Continuar, rotina, desafio e atividade recomendada.

Comportamentos:
- Continuar abre a próxima atividade realmente pendente.
- A rotina apresenta o progresso do dia.
- A recomendação explica por que foi sugerida.
- O estado é persistido após cada conclusão.
- O painel separa nível de XP de etapa de aprendizagem.

#### A2. Rotina de hoje
Combinar aquecimento, técnica, teoria/percepção, repertório e autoavaliação/gravação. O usuário escolhe uma duração. As atividades iniciáveis abrem diretamente o módulo correspondente. A conclusão automática deverá depender da atividade, e não apenas de uma caixa marcada.

#### A3. Meu progresso
Exibir tempo de estudo, dias praticados, sequência atual e recorde, aulas/atividades concluídas, notas avaliadas, precisão, músicas estudadas, melhores resultados, competências dominadas, dificuldades e revisões pendentes. Indicadores de precisão dependem de tentativas reais e não podem ser estimados artificialmente.

### B. Teoria

#### B1. Catálogo
Organizar por módulos: instrumento e anatomia; pegada e postura; respiração e embocadura; notas e furos; tablatura; ritmo e compassos; escalas; intervalos; harmonia; posições; técnicas; estilos; improvisação; ouvido; manutenção e performance.

#### B2. Aula individual
Cada aula contém objetivos, explicação em linguagem simples, ilustrações, áudio demonstrativo, tablatura/exemplo, botão ouvir novamente, perguntas ou tarefa prática, feedback e botão continuar.

Abrir uma aula não significa dominá-la. Conclusão e domínio são estados diferentes.

#### B3. Dicionário musical
Consultar notas, figuras rítmicas, pausas, compassos, escalas, intervalos, acordes, posições, bends e símbolos da tablatura. Os itens compatíveis poderão ter reprodução de áudio.

#### B4. Treinamento auditivo
Exercícios de identificação de notas, comparação de alturas, intervalos, sequências, repetição de melodias e reprodução de ouvido. A dificuldade cresce após evidência de acerto.

### C. Prática

#### C1. Central de prática
Atalhos para afinador, diagnóstico, notas isoladas, sopro/aspiração, alternância, saltos, escalas, ritmo, articulação, bends, técnicas avançadas e desafios.

#### C2. Afinador
Preservar o existente. Exibir nota, oitava, frequência, cents, nível de entrada, indicação de nota acima/abaixo, seleção de microfone, calibração geral e individual, ajuda e cópia/restauração da calibração.

O afinador deve distinguir silêncio, ruído e nota estável. Permissão de microfone será solicitada somente quando necessária.

#### C3. Mapa da gaita
Mostrar os dez furos com notas sopradas e aspiradas para a tonalidade configurada. Cada posição terá número, nota, direção, reprodução sonora e estados visuais. A convenção visual deverá ser consistente em todas as telas.

#### C4. Exercício técnico
Cada exercício apresenta instrução, demonstração, nota/sequência-alvo, captação de áudio quando aplicável, resultado, orientação para corrigir, repetição e avaliação.

Categorias: notas isoladas, sopro, aspiração, alternância, transições, saltos, notas longas, escalas, articulação, bends e técnicas de expressão.

#### C5. Ritmo
Incluir metrônomo, BPM ajustável, pulsação visual, contagem de entrada, exercícios rítmicos, repetição, detecção de antecipação/atraso e dificuldade progressiva.

#### C6. Diagnóstico de nivelamento
Avaliar notas, respiração/alternância, ritmo, saltos, bends, técnica, ouvido e fraseado; em futura revisão incluir teoria/harmonia/posições. Mostrar recomendação, evidências, pontos fortes e lacunas. O diagnóstico recomenda um ponto de entrada; não apaga conteúdos nem recompensas antigos.

### D. Músicas

#### D1. Biblioteca
Filtros por nome, artista/compositor, dificuldade, gênero, tonalidade, técnica, duração, favoritas, recentes e disponibilidade offline.

#### D2. Detalhe da música
Exibir nome, autor/artista, capa/ilustração, nível, tonalidade, BPM, duração, técnicas, tablatura, prévia e objetivos. Ações: tocar junto, praticar tablatura, ouvir demonstração, favoritar e baixar conteúdo permitido.

#### D3. Tablatura
Mostrar furo, sopro/aspiração, nota musical, duração, pausa, compasso, nota atual e próximas notas. A convenção de sinais será ensinada e padronizada.

#### D4. Toque junto
Preparação: música, BPM, velocidade e modo. Antes de iniciar, sempre mostrar 3, 2, 1, COMEÇA!, com sinais sonoros opcionais.

Durante: acompanhamento, tablatura sincronizada, nota atual, próximas notas, direção do ar, compasso, barra de progresso, BPM, pausar, reiniciar e encerrar.

Controles: velocidade, metrônomo, demonstração, volume/silenciar acompanhamento, repetir trecho, selecionar início/fim e aguardar a nota correta. A sincronização deve usar o relógio de áudio, não depender somente de temporizadores da interface.

#### D5. Modo avaliação
Executar sem ajuda de espera, mantendo critérios claros. Avaliar apenas dimensões observáveis: nota, tempo e duração; direção será inferida pelo alvo musical quando as notas permitirem, sem alegar medição física do fluxo de ar. A pontuação será baseada em evidência de áudio e não em sons reproduzidos pelo próprio app.

#### D6. Importação
Preservar MIDI e arquivos de áudio já aceitos. Mostrar formato, duração e limitações. MIDI deve manter eventos/timing; MP3/WAV/M4A/OGG requerem análise de melodia, e a tablatura resultante deve permitir revisão/edição. Não prometer separação automática de instrumentos em áudio polifônico.

### E. Ajustes

#### E1. Preferências
Tema, idioma quando disponível, sons/efeitos, animações, notificações, acessibilidade e tamanho de texto.

#### E2. Áudio
Entrada de microfone, sensibilidade, calibração, latência, volume do acompanhamento, volume de efeitos e estado da permissão.

#### E3. Gaita
Tipo de instrumento, quantidade de furos, tonalidade, afinação e configurações do mapa. A primeira experiência prioriza gaita diatônica de dez furos; outros modelos podem ser acrescentados sem quebrar o perfil atual.

#### E4. Conta e dados
Perfil local, backup, restauração, exportação, privacidade e sincronização quando backend estiver configurado. Nuvem não pode ser exibida como ativa enquanto não houver autenticação, RLS e recuperação de conta testadas.

#### E5. Ajuda
Guias do afinador, tablatura, respiração, microfone, calibração, modos de prática, importação e solução de problemas.

## 5. Trilha de aprendizagem proposta

A nova organização terá dez níveis, derivados das oito etapas atuais:

| Nível | Nome | Origem legada | Resultado de aprendizagem |
|---|---|---:|---|
| 1 | Fundamentos e instrumento | 1 | Conhecer a gaita, segurar, cuidar e respirar sem tensão |
| 2 | Primeiras notas e leitura | 1 | Produzir notas limpas, localizar furos, entender tablatura e tocar melodias simples |
| 3 | Coordenação e precisão | 2 | Alternar sopro/aspiração e mudar de furos com controle |
| 4 | Ritmo e musicalidade | 2 | Executar escalas, articulação e dinâmica em tempo estável |
| 5 | Técnicas intermediárias | 3 | Executar bends, vibrato, concha, bloqueio e trinados básicos |
| 6 | Harmonia e posições | 4 | Entender intervalos, escalas, posições e acompanhar blues |
| 7 | Técnica avançada | 5 | Controlar bends avançados, oitavas e fraseado |
| 8 | Técnicas profissionais e cromatismo | 6 | Desenvolver overblows/overdraws, modos, transposição e timbre |
| 9 | Ouvido e fluência musical | 7 | Aprender melodias de ouvido e improvisar em mais de um tom |
| 10 | Repertório e performance | 8 | Manter repertório, interpretar, gravar e apresentar |

A divisão dos estágios legados 1 e 2 cria níveis menores sem descartar sua trilha. Os IDs antigos continuam válidos; a associação de cada aula/exercício aos novos níveis será detalhada antes de ativar novos bloqueios.

## 6. Sistemas transversais

### Professor adaptativo
- Registrar evidência por competência.
- Separar conhecimento teórico, execução, afinação, ritmo e autoavaliação.
- Identificar erros recorrentes.
- Recomendar exercício corretivo com explicação do motivo.
- Permitir dispensar ou adiar uma recomendação sem penalidade.
- Programar revisão espaçada com base no desempenho.
- Não declarar domínio apenas por XP ou checklist.

### Motor de reconhecimento
- Captar áudio com autorização.
- Filtrar ruído e avaliar volume/confiança.
- Detectar frequência fundamental.
- Comparar com nota-alvo, tolerância, duração e timing.
- Exibir acerto, nota diferente, nota instável, atraso, antecipação ou falta de sinal.
- Rejeitar resultados de baixa confiança em vez de gerar falso erro.
- Diferenciar avaliação de afinação (altura) de avaliação rítmica.
- Não alegar que o microfone mede diretamente o fluxo de ar.

### Motor musical
- Reproduzir bases, demonstrações e metrônomo.
- Controlar BPM e velocidade.
- Sincronizar tablatura com áudio.
- Gerenciar pausa, retomada, contagem, loop e encerramento.
- Evitar sobreposição de fontes de áudio.
- Liberar microfone e recursos ao sair.

### Progressão e gamificação
- XP, estrelas, medalhas, sequências, metas e desafios.
- Recompensas devem estimular consistência e melhoria.
- Pontos não substituem evidência de domínio.
- Rankings online são fase posterior e dependem de backend, privacidade e moderação.

### Mascote
O Bem-te-vi guia, demonstra e comemora atividades dentro das telas. Não fará voo como transição de navegação.

### Persistência
- Continuar compatível com o estado legado.
- Versionar qualquer novo esquema.
- Backup antes de migrações.
- Migração idempotente e reversível quando possível.
- Manter progresso offline.
- Sincronizar nuvem só depois de autenticação, RLS, mesclagem de conflitos e recuperação testadas.

## 7. Requisitos não funcionais

- Android e navegadores móveis suportados.
- PWA instalável, cache offline e APK via Capacitor.
- Interface responsiva, prioritariamente vertical.
- Botões grandes e alvos de toque confortáveis.
- Cores nunca serão o único indicador de acerto/erro.
- Tablatura e notas legíveis em telas pequenas.
- Baixa latência no áudio e sincronização estável.
- Sem travamentos ou recursos de microfone presos após sair.
- Mensagens claras para permissão negada, microfone indisponível, áudio ruidoso e conteúdo offline ausente.
- Acessibilidade e redução de animações quando solicitadas pelo sistema.

## 8. Critérios de aceitação globais

1. Todas as cinco áreas atuais permanecem acessíveis.
2. Cada tela abre, volta e mantém seu estado esperado.
3. Nenhum ID legado é apagado ou renomeado.
4. Progresso, favoritos, importações e calibração sobrevivem a reinício e migração.
5. Diagnóstico registra evidência e não altera conteúdo anterior.
6. Tablatura, áudio e contagem permanecem sincronizados.
7. Contagem regressiva é exatamente 3, 2, 1, COMEÇA! antes da base.
8. Reconhecimento de baixa confiança não pontua como erro.
9. Estatísticas e estrelas refletem dados reais.
10. Offline funciona para os conteúdos efetivamente armazenados em cache.
11. A transição do mascote continua sem voo entre páginas.
12. Testes automatizados passam e cada recurso de áudio é validado também em aparelhos reais antes de ser declarado concluído.

## 9. Plano modular de implementação

### Módulo 0 — Auditoria e proteção
- Inventário de telas, IDs, armazenamento e conteúdo.
- Corrigir testes incompatíveis com o código real.
- Documentar regras de preservação.
- Criar mapa de oito etapas para dez níveis.

### Módulo 1 — Registro curricular
- Publicar metadados dos dez níveis.
- Referenciar a etapa legada de origem.
- Manter a trilha antiga como fonte de verdade.
- Testar integridade e cobertura das oito origens.

### Módulo 2 — Integração da trilha
- Distribuir aulas e atividades por nível.
- Integrar l4/l5 que hoje não aparecem em uma rota de aprendizagem.
- Acrescentar diagnóstico de harmonia/posições.
- Migrar ponto de entrada sem apagar histórico.

### Módulo 3 — Professor adaptativo
- Integrar competências.
- Tornar revisões acionáveis.
- Criar recomendações explicáveis.
- Validar desbloqueios com evidência.

### Módulo 4 — Experiência musical
- Biblioteca e detalhes.
- Tablatura enriquecida.
- Acompanhamento e controles de prática.
- Avaliação musical com dados observáveis.

### Módulo 5 — Reconhecimento avançado
- Validar YIN com gravações reais.
- Analisar confiança, frequência, duração e timing.
- Calibrar em diferentes aparelhos e gaitas.
- Desenvolver indicadores de sopro/aspiração sem prometer medição direta.

### Módulo 6 — Conclusão e publicação
- Gamificação, metas e estatísticas.
- Revisão visual e acessibilidade.
- Testes PWA, offline e Android.
- Auditoria de dependências.
- Publicar apenas após critérios de aceitação.

## 10. Regra de entrega

Cada módulo deve ter:
- escopo fechado;
- arquivos afetados identificados;
- testes novos e regressivos;
- verificação de preservação de estado;
- resultado de CI;
- limitações conhecidas;
- revisão antes de integrar na branch principal.

A implementação não será considerada concluída apenas por apresentar a interface. O comportamento real e a preservação do conteúdo são critérios obrigatórios.
