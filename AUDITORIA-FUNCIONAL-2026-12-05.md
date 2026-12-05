# Auditoria funcional — Gaita Bem-te-vi
**Data:** 5 de dezembro de 2026  
**Base auditada:** branch main, commit 6906b5bff98f0e4d02ca68097a5a4ba2317be5e6  
**Objetivo:** registrar o estado funcional real antes de ampliar a trilha pedagógica e a experiência musical.

## 1. Escopo e método

Foram inspecionados o HTML e JavaScript principal, o motor de detecção de áudio, a fundação pedagógica, o service worker, o manifesto PWA, os testes automatizados, o fluxo de compilação Android e a documentação funcional existente. Também foram consultados os resultados do GitHub Actions associados ao commit-base.

Esta é uma auditoria estática do código e dos resultados de CI disponíveis. Não foi possível executar o projeto em um navegador ou aparelho Android nesta sessão; portanto, não se afirma que microfone, áudio, sincronização ou interface tenham sido validados fisicamente.

## 2. Inventário da aplicação existente

### Navegação principal

A aplicação mantém cinco áreas:
1. **Início:** saudação do mascote, XP, sequência de dias, escolha inicial do nível, botão Continuar, rotina diária, diário de progresso, meta diária e desafio semanal.
2. **Teoria:** catálogo sequencial de aulas com explicações, imagens/diagramas, perguntas de múltipla escolha, feedback e revisão rápida.
3. **Prática:** diagnóstico inicial, trilha de oito etapas e treinos avulsos.
4. **Músicas:** repertório integrado, filtros, favoritos, recentes e importação de arquivos.
5. **Ajustes:** configuração da gaita, microfone, afinação, aparência, metas, efeitos, nivelamento, backup/restauração, limpeza de progresso e ajuda.

### Telas internas e sobreposições

A aplicação também contém telas sobrepostas para execução musical, afinador, detalhe da etapa, diário de progresso, rotina diária, aula teórica e diálogos de resultado/ajuda. A navegação do botão voltar é integrada ao histórico do navegador e ao tratamento nativo do Android.

A versão principal não contém a camada navFlight nem a animação mascotScreenFlight. Há animações de entrada/saída das telas e animações do mascote dentro das atividades, mas a transição entre páginas não usa o voo do pássaro. Esse comportamento deve continuar preservado.

### Conteúdo pedagógico encontrado

| Conteúdo | Quantidade encontrada | Observação |
|---|---:|---|
| Etapas da trilha atual | 8 | Definidas em ST |
| Testes de diagnóstico | 8 | d1 a d8 |
| Exercícios práticos ACT2 | 15 | Identificadores a_* |
| Sequências guiadas LES | 9 | l1 a l9 |
| Treinos avulsos WORK | 8 | w1 a w8 |
| Aulas teóricas TH | 38 | IDs existentes devem ser preservados |
| Músicas integradas | 18 | Inclui melodias tradicionais e faixas originais |
| Rotina diária | 5 blocos | Quatro ações iniciáveis no app e uma orientação de gravação/autoavaliação |

## 3. Mapeamento das oito etapas atuais

| Etapa atual | Objetivo e conteúdo | Atividades práticas ligadas |
|---|---|---|
| 1 — Fundamentos | Anatomia, pegada, respiração, embocadura, notas individuais, localização dos furos e primeiras melodias | l1, l2, l3, w1, w2 |
| 2 — Controle e musicalidade | Alternância de sopro/aspiração, saltos, escala maior, ritmo, metrônomo, articulação, dinâmica e memorização | a_alt, w3, w4, l6, a_esc, a_art |
| 3 — Técnicas intermediárias | Bending, vibrato, concha das mãos, tongue blocking, trinados, acordes e improvisação inicial | l7, l8, w6, w5, w8, a_trill |
| 4 — Harmonia e posições | Intervalos, campo harmônico, pentatônicas, 1ª/2ª/3ª posições, blues de 12 compassos e acompanhamento | a_pent, w7, a_pos3, a_blues12 |
| 5 — Nível avançado | Bends precisos, blow bends, oitavas, tongue slap/flutter, fraseado e solos | a_b3, l9, a_b10 |
| 6 — Técnicas profissionais | Overblows/overdraws, cromatismo, modos, transposição, improvisação e timbre | a_mix, a_min, a_phr |
| 7 — Domínio musical | Tocar de ouvido, aprender músicas, improvisar em tons diferentes, acompanhar outros músicos e criar arranjos | a_ear1, a_ear2, a_ear3 |
| 8 — Performance | Repertório, interpretação, gravação/apresentação e consistência | Sem exercício ACT próprio; exige cinco músicas com três estrelas e autoavaliação |

As etapas também possuem aulas teóricas e critérios de autoavaliação. Os identificadores das aulas, exercícios, músicas e critérios existentes são parte dos dados persistidos e não podem ser renomeados sem migração explícita.

### Funcionamento atual do desbloqueio

- A primeira etapa abre por padrão.
- As etapas seguintes dependem da conclusão da etapa anterior, salvo nivelamento inicial.
- Uma etapa comum exige pelo menos uma estrela em cada atividade vinculada e marcação de todos os critérios de autoavaliação.
- A etapa 8 também exige cinco músicas com três estrelas.
- A conclusão anterior ao ponto de entrada recomendado pelo diagnóstico é tratada como dispensada/concluída para fins de desbloqueio.

A conclusão dos critérios de autoavaliação é declaratória: o aluno marca caixas manualmente. Isso não equivale a uma demonstração técnica observada pelo aplicativo.

### Diagnóstico atual

Os oito testes são:
- d1 — notas dos dez furos, soprando e aspirando;
- d2 — alternância de sopro e aspiração;
- d3 — ritmo com metrônomo;
- d4 — saltos entre furos;
- d5 — bends controlados;
- d6 — técnicas avançadas;
- d7 — percepção auditiva;
- d8 — fraseado e performance.

O resultado passa pela função de nivelamento da fundação pedagógica. A recomendação percorre as evidências em ordem e interrompe o avanço quando uma etapa fica abaixo do limiar definido. A cobertura de harmonia, posições e acompanhamento ainda não possui um teste de diagnóstico dedicado equivalente aos critérios da etapa 4.

## 4. Inventário funcional por área

### Início
- XP e nível de XP calculado a cada 100 pontos.
- Sequência de dias.
- Meta diária em minutos.
- Escolha inicial de experiência, que define o ponto de entrada.
- Continuar atividade pendente.
- Rotina configurável em 15, 30, 40 ou 60 minutos.
- Desafio semanal baseado em uma música.
- Diário com progresso, habilidades autoavaliadas, repertório, dificuldades anotadas, tentativas recentes e revisões programadas.

Há dois conceitos distintos que precisam ser explicados na interface: nível de XP (gamificação) e etapa da trilha (competência/currículo).

### Teoria
- 38 objetos de aula no catálogo.
- Liberação sequencial: a aula seguinte abre após a anterior ser concluída.
- Abertura de aulas ligadas a uma etapa.
- Etapas podem abrir uma aula diretamente, mantendo o fluxo da trilha.
- Perguntas apresentam retorno imediato e podem repetir perguntas erradas.
- Revisão rápida com perguntas de aulas já concluídas.

### Prática e áudio
- Mapa de dez furos, com posições sopradas e aspiradas.
- Exercícios com sequência de notas, modo de espera pela nota ou modo sincronizado por tempo.
- Modos valendo estrelas e prática sem pontuação.
- Controle de andamento.
- Demonstração sonora.
- Metrônomo/guia em exercícios compatíveis.
- Afinador com microfone, seleção de dispositivo, nível de entrada, indicação de nota/frequência/cents e calibração geral/individual.
- Cópia de segurança independente da calibração.

### Músicas e importação
- 18 músicas integradas detectadas na lista principal.
- Filtros Todas, Fácil, Médio, Importadas, Favoritas e Recentes.
- Histórico limitado de recentes e favoritos persistidos.
- Importação de MIDI, MP3, WAV, M4A e OGG.
- MIDI é interpretado por eventos de notas.
- Áudio comprimido é analisado como melodia estimada; o caminho atual usa o primeiro canal e análise monofônica simplificada, não separação de instrumentos. Os próprios textos do app recomendam MP3 com melodia solo.
- O app tenta transpor a música e mapear as notas para furos compatíveis; notas sem posição podem ser ignoradas. O usuário deve ser informado dessa limitação.

### Ajustes
- Tom da gaita e visualização (furo+nota, apenas furo ou apenas nota).
- Opção de bends em músicas.
- Seleção de microfone, sensibilidade, tolerância em cents e equivalência de oitava.
- Afinador e calibração.
- Intensidade do plano de fundo, padrão 70%.
- Meta de 5, 10 ou 15 minutos.
- Sons e efeitos.
- Refazer nivelamento.
- Backup/restauração do estado e limpeza do progresso.
- Ajuda contextual com explicações sobre os recursos.

## 5. Arquitetura técnica observada

### Persistência e migração
- O estado legado é salvo no armazenamento local com a chave gaita.
- O estado contém, entre outros campos, XP, sequência, etapa de entrada, atividades concluídas, melhores resultados, tom da gaita, músicas importadas, favoritos, recentes, calibrações, preferências, rotina e anotações.
- gaita-architecture.js acrescenta versão de esquema, metadados, nivelamento, competências, revisões, tentativas e campo de nuvem, preservando os demais campos.
- A função de registro de tentativas mantém até 500 tentativas recentes.
- O backup exportável inclui dados compatíveis do estado existente.
- Não há integração cloud ativa. O esquema Supabase e arquivo de exemplo estão preparados, mas não existe configuração/credencial do projeto no repositório.

### Reconhecimento de áudio
- gaita-audio.js implementa detecção de altura baseada em YIN sem dependências externas.
- O detector usa uma janela de 4096 amostras, faixa configurada de 100 a 1800 Hz, limiar de RMS e confiança mínima.
- O fluxo de execução converte a detecção para nota MIDI arredondada antes de compará-la ao alvo. Portanto, a avaliação atual das atividades é principalmente por correspondência de semitom; não constitui avaliação fina de cents, embocadura ou fluxo de ar.
- O afinador possui fluxo próprio de calibração e exibe informações de afinação.
- A aplicação não possui sensor físico de fluxo de ar. A distinção de sopro/aspiração em exercícios ocorre pela comparação da nota esperada, não por medição direta da direção do ar.

### Demonstrações sonoras
- Existe tentativa de carregar samples reais de uma biblioteca pública de gaita como âncoras e transpor a reprodução.
- Se a rede, CORS ou o arquivo falhar, há fallback sintetizado.
- Os samples não representam uma gravação separada para cada furo/direção e não estão incorporados integralmente ao pacote offline. Não prometer timbre autêntico offline completo.

### PWA e Android
- PWA com manifesto, service worker e estratégia de cache versionada.
- O service worker principal declara cache v27 e mantém o app shell e assets locais.
- O build Android usa Capacitor, declara permissões de áudio e cria tratamento do botão voltar nativo.
- O workflow de Android gerou APK com sucesso no run 49 associado ao commit-base.
- A execução de build não comprova testes de áudio em aparelho real.

## 6. Problemas, riscos e lacunas identificados

| Prioridade | Achado | Consequência / ação recomendada |
|---|---|---|
| Bloqueador de QA | app-smoke.test.cjs espera que o manifesto use bem-te-vi-icon.jpg, mas manifest.webmanifest declara ícones PNG | Alinhar teste com o manifesto real e manter a arte JPG apenas onde o fluxo Android a utiliza |
| Bloqueador de QA | O mesmo teste espera cache v22 e exige navFlight/mascotScreenFlight; a versão atual usa cache v27 e não contém a transição de voo | Atualizar o teste para validar o cache declarado e impedir regressão da animação removida |
| Conteúdo sem caminho claro | l4 e l5 existem em LES, mas não são referenciados em ST nem exibidos por uma lista geral de LES | Reintegrar esses conteúdos na trilha/treinos sem mudar seus IDs nem apagar dados |
| Diagnóstico incompleto | Não há teste dedicado de harmonia, posições e acompanhamento | Criar evidências específicas antes de usar esses critérios para nivelamento adaptativo |
| Evidência insuficiente | Checkboxes de domínio são autoavaliações | Tratar como evidência complementar, não como prova de domínio |
| Professor adaptativo parcial | CompetencyStatus e canUnlock existem na fundação, mas o fluxo principal ainda usa desbloqueio legado; recomendações pedagógicas não estão plenamente ligadas à rotina | Integrar competências e recomendações depois de validar critérios e migração |
| Revisão pouco acionável | Revisões aparecem no diário, mas ainda não constituem uma fila integrada de prática recomendada | Adicionar ações para iniciar a revisão e marcar seu resultado |
| Performance não instrumentada | A rotina orienta gravar externamente; não há MediaRecorder no script principal | Especificar gravação local, consentimento e armazenamento antes de prometer gravação dentro do app |
| Importação de áudio limitada | Extração MP3 é monofônica simplificada e não separa instrumentos | Indicar limitações, oferecer edição de tablatura e priorizar MIDI ou melodia solo |
| Samples externos | Samples reais dependem de rede na primeira utilização; fallback sintetizado | Criar pacote offline licenciado antes de prometer áudio autêntico offline |
| Cloud desativada | Supabase está documentado, mas não configurado | Não exibir sincronização como recurso ativo |
| Dependências | O log de instalação do run 92 informou uma vulnerabilidade de alta severidade | Fazer auditoria npm audit e resolver com atualização controlada, sem atualizar dependências às cegas |

### Resultado do CI observado

- Testes do Gaita Bem-te-vi, run 92: falha no passo npm test, precisamente em app-smoke.test.cjs, linha 65, porque o teste espera que o manifesto declare um JPEG que não está listado.
- Build Android, run 49: conclusão success.
- O teste falha antes de executar outras verificações antigas e incompatíveis; por isso, o teste atualizado deverá também corrigir as expectativas de cache e de ausência da transição do pássaro.

## 7. Mapeamento proposto: oito etapas atuais para dez níveis novos

A trilha nova é uma organização pedagógica. As etapas legadas permanecem como fonte de verdade durante a primeira migração.

| Novo nível | Nome proposto | Etapa legada de origem | Conteúdo principal |
|---|---|---:|---|
| 1 | Fundamentos e instrumento | 1 | Anatomia, pegada, cuidados, respiração e embocadura |
| 2 | Primeiras notas e leitura | 1 | Notas individuais, furos, sopro/aspiração, tablatura e melodias simples |
| 3 | Coordenação e precisão | 2 | Alternância, saltos, transições e controle de notas |
| 4 | Ritmo e musicalidade | 2 | Escalas, metrônomo, articulação, dinâmica e memorização |
| 5 | Técnicas intermediárias | 3 | Bends, vibrato, concha, bloqueio de língua, trinados e improvisação inicial |
| 6 | Harmonia e posições | 4 | Intervalos, campo harmônico, pentatônicas, posições e blues |
| 7 | Técnica avançada | 5 | Bends precisos, blow bends, oitavas, tongue slap/flutter e solos |
| 8 | Técnicas profissionais e cromatismo | 6 | Overblows, overdraws, cromatismo, modos, transposição e timbre |
| 9 | Ouvido e fluência musical | 7 | Tirar músicas de ouvido, improvisar em tons diferentes e criar arranjos |
| 10 | Repertório e performance | 8 | Repertório, interpretação, gravação e apresentação |

A divisão 1→2 e 2→2 é intencional: os dois primeiros estágios legados são amplos e podem sustentar dois níveis menores. Os demais têm correspondência um-para-um. Nenhum ID legado será alterado por este mapa.

## 8. Regras de preservação obrigatórias

1. Manter as cinco áreas principais e os IDs de navegação.
2. Não remover telas, atividades, músicas, samples, configurações ou conteúdo existente.
3. Não renomear IDs l*, w*, a_*, d*, t* ou g* sem migração explícita.
4. Não sobrescrever o estado gaita em migrações incompletas.
5. Fazer backup antes de qualquer conversão de dados.
6. Manter o afinador e suas calibrações.
7. Manter importações, favoritos, histórico e melhores resultados.
8. Não reintroduzir o voo do mascote na transição entre páginas.
9. Não apresentar sincronização cloud como ativa enquanto não configurada.
10. Não simular reconhecimento ou pontuação musical real.

## 9. Próximas ações técnicas

1. Corrigir a suíte de smoke tests para refletir os ativos, cache e navegação reais.
2. Adicionar um registro versionado e isolado da trilha de dez níveis, referenciando as oito etapas legadas.
3. Documentar esta auditoria e a especificação funcional no repositório.
4. Reintegrar l4/l5 e ampliar o diagnóstico em módulo posterior, com testes próprios.
5. Só então ligar os novos níveis à interface e ao motor pedagógico, sempre com migração aditiva e regressão.

## 10. Limites desta auditoria

Esta auditoria não declara que o reconhecimento de áudio foi validado com gaitas físicas, que a sincronização musical foi medida em Android, que a gravação está implementada ou que o backend cloud está ativo. Essas verificações dependem de execução em ambiente real e devem ter evidência de teste associada.
