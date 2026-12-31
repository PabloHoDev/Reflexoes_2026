# Fontes para conferência

Abra o link e use `Ctrl+F` com o trecho da terceira coluna. Consulta em 30 e 31 de dezembro de 2026.

- **A:** fonte original, com o trecho ou o dado localizado nela.
- **B:** reportagem ou comunicado sobre o dado; a fonte original não foi lida.
- **C:** cálculo próprio sobre dado de nível A. Refaça com `node scripts/analise.mjs`.

## Post 1: a pergunta

| Afirmação | Fonte | O que procurar na página | Nível |
|---|---|---|---|
| A melhor IA resolvia 2% em 2023 | [Artigo do SWE-bench](https://arxiv.org/abs/2310.06770) | `1.96` (o texto arredonda) | A |
| 97% em 2026, em versão revisada | [Vals AI](https://www.vals.ai/benchmarks/swe_bench_verified) | `97.00%` | A |
| O teste de 2026 tem ressalvas | [OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) | `contaminated` | A |
| Mais de 400 mil devs a mais, segundo estudo | [Universidade de Boston](https://sites.bu.edu/tpri/2026/04/07/why-hasnt-ai-killed-the-software-developer-jobs/) | `400,000` | A |
| Governo: 1.692.100 devs em 2023 | [BLS, projeção 2023 a 2033](https://www.bls.gov/opub/ted/2025/ai-impacts-in-bls-employment-projections.htm) | `1,692,100` | A |
| Governo: 1.717.800 devs em 2025 | [BLS, desenvolvedores](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) | `1,717,800` | A |

## Post 2: as vagas

| Afirmação | Fonte | O que procurar na página | Nível |
|---|---|---|---|
| Índice: 234 (28/02/2022), 143 (30/11/2022), 61 (17/05/2025), 82 (11/12/2026) | [Indeed, via FRED](https://fred.stlouisfed.org/series/IHLIDXUSTPSOFTDEVE) | Passe o mouse no gráfico em cada data ou baixe o CSV | A |
| Cerca de metade da queda antes do ChatGPT | [Indeed, via FRED](https://fred.stlouisfed.org/series/IHLIDXUSTPSOFTDEVE) | Por dia: (233,85 − 142,51) ÷ (233,85 − 61,11) = 53%. Por média mensal: 49% | C |
| Subiu cerca de um terço desde o piso | [Indeed, via FRED](https://fred.stlouisfed.org/series/IHLIDXUSTPSOFTDEVE) | Por dia: 82,43 ÷ 61,11 = +35%. Por média mensal: +32% | C |
| Todas as vagas 7% acima do nível de antes da pandemia | [Indeed, via FRED](https://fred.stlouisfed.org/series/IHLIDXUS) | 107,47 em 11/12/2026 | A |
| Vagas de dados 38% abaixo | [Indeed, no GitHub](https://github.com/hiring-lab/job_postings_tracker/blob/master/US/job_postings_by_sector_US.csv) | `Data & Analytics`, `total postings`, 04/12/2026: 62,34 | A |
| ChatGPT lançado em 30/11/2022 | [OpenAI](https://openai.com/index/chatgpt/) | `November 30, 2022` | A |
| A primeira metade ser ressaca da pandemia | [Interpretação](https://www.cnbc.com/2026/10/11/ai-software-developer-jobs.html) | `not solely an AI story` (McKinsey). É hipótese, e o texto diz "o mais provável" | B |

## Post 3: as idades

| Afirmação | Fonte | O que procurar na página | Nível |
|---|---|---|---|
| 41 a 49 anos: 122,7. 22 a 25 anos: 85,3 | [Stanford, painel com dados da ADP](https://digitaleconomy.stanford.edu/project/indicators/canaries/) | Seção de desenvolvedores de software; o CSV baixável traz nov/2026, com nov/2022 = 100 | A |
| Boa parte da queda até o fim de 2023 | [Stanford, painel](https://digitaleconomy.stanford.edu/project/indicators/canaries/) | Índice 91,0 em nov/2023 e mínimo de 79,1 em abr/2025: 43% da queda máxima | C |
| Queda onde a IA substitui a tarefa; menos contratação, mais que demissão | [Stanford, agosto de 2026](https://digitaleconomy.stanford.edu/news/canariesaug26/) | `reduced hiring of young workers` | A |
| Os dados não provam causa | [Stanford, agosto de 2026](https://digitaleconomy.stanford.edu/news/canariesaug26/) | `not causal estimates` | A |
| A diferença por exposição à IA é maior nessa amostra que nas pesquisas nacionais | [Stanford, agosto de 2026](https://digitaleconomy.stanford.edu/news/canariesaug26/) | `larger in the ADP analysis sample` | A |
| As quedas antigas têm outras causas | [Stanford, fevereiro de 2026](https://digitaleconomy.stanford.edu/news/canaries-interest-rates-and-timinga-more-on-recent-drivers-of-employment-changes-for-young-workers) | `at least partly` | A |
| Gupy: vagas de entrada recuaram cerca de 11%; 2025 foi o melhor ano | [IT Forum](https://itforum.com.br/noticias/ia-programadores-juniores-mercado/) | `recuaram cerca de 11%` e `melhor ano da série` | B |

## Post 4: as profissões

| Afirmação | Fonte | O que procurar na página | Nível |
|---|---|---|---|
| Programador: −7% | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm) | `decline 7 percent` | A |
| Programador codifica o que outro projetou | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm) | `turn the designs created by software developers` | A |
| Média de todas as ocupações: 3% | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm) | `Total, all occupations` no gráfico de projeção | A |
| Desenvolvedor: +10%. QA: +6% | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) | `grow 10 percent`; linha `15-1253` | A |
| Segurança: +21% | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm) | `grow 21 percent` | A |
| Administrador de banco: 0%. Arquiteto: +9% | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/database-administrators.htm) | Linhas `15-1242` e `15-1243` | A |
| Desenvolvedor web: +4% | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm) | Linha `15-1254` | A |
| Cientista de dados: +35% | [BLS](https://www.bls.gov/ooh/math/data-scientists.htm) | `grow 35 percent` | A |
| A projeção para programador já foi de −9,6% | [BLS, projeção 2023 a 2033](https://www.bls.gov/opub/mlr/2024/article/industry-and-occupational-employment-projections-overview-and-highlights-2023-33.htm) | `decline by 9.6 percent` | A |
| 110 mil programadores contra 1,7 milhão de devs | [BLS](https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm) | `110,800`; na página de desenvolvedores, `1,717,800` | A |
| Muita gente entrava pela parte de só digitar o código | Interpretação, sem fonte | O texto avisa que é leitura do autor | - |
| A projeção para devs já foi de quase 18% | [BLS, projeção 2023 a 2033](https://www.bls.gov/opub/ted/2025/ai-impacts-in-bls-employment-projections.htm) | `17.9` | A |

## Só no artigo do Medium

| Afirmação | Fonte | O que procurar na página | Nível |
|---|---|---|---|
| Termo "inteligência artificial" na proposta de Dartmouth | [John McCarthy, Stanford](http://jmc.stanford.edu/articles/dartmouth.html) | `1955 Dartmouth Proposal` | A |
| Fortran lançado em 1957 | [IBM](https://www.ibm.com/history/fortran) | `1957` | A |
| Livro de James Martin, 1982 | [Biblioteca da Texas A&M](https://libcat.library.tamu.edu/Record/in00000072627) | Ano da edição. O site bloqueia acesso automático: só vi o registro pelo resultado da busca | B |
| Transformer, 2017 | [arXiv](https://arxiv.org/abs/1706.03762) | `Attention Is All You Need` | A |
| Prévia do Copilot, 2021 | [GitHub](https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/) | `technical preview` | A |
| 75% do código novo do Google; antes, 50% | [Google](https://blog.google/intl/pt-br/produtos/nas-nuvens/cloud-next-2026-sundar-pichai/) | `75%` | A |
| Um em cada três Pull Requests com agente | [CNBC](https://www.cnbc.com/2026/10/11/ai-software-developer-jobs.html) | `one in three` | B |
| 142.393 cortes citando IA, 21%, +160% | [Challenger, novembro de 2026](https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf) | `142,393` | A |
| Emprego de quem programa cresce cerca de 3 pontos a menos; 500 mil | [Federal Reserve](https://www.federalreserve.gov/econres/feds/files/2026018pap.pdf) | `about 3` e `500,000` (p. 22 e 23) | A |
| Produtividade 6% e produção 9,3% ao ano | [Universidade de Boston](https://sites.bu.edu/tpri/files/2026/04/TPRI_Report_SW_developers.pdf) | `6.0 percent` e `9.3 percent` | A |
| Copilot: 55,8% mais rápido numa tarefa | [arXiv](https://arxiv.org/abs/2302.06590) | `55.8%` | A |
| METR 2025: 19% mais lentos | [arXiv](https://arxiv.org/abs/2507.09089) | `19%` | A |
| METR 2026: resultado não confiável; 30% a 50% não enviaram tarefas | [METR](https://metr.org/blog/2026-02-24-uplift-update/) | `unreliable signal` e `30% to 50%` | A |
| Falha de segurança em cerca de 44% das tarefas | [Veracode](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk) | `44%` | A |
| Mais entregas e menos estabilidade; quase 5 mil pessoas | [Google, pesquisa DORA](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) | `negative relationship` | A |
| 6,6% confiam para decisões importantes; 48% quando dá para verificar | [Stack Overflow 2026](https://survey.stackoverflow.co/2026/) | `6.6%` e `48.0%` | A |
| Projeção para devs de 15,8%, 2024 a 2034 | [BLS](https://www.bls.gov/ted/2026/artificial-intelligence-information-technology-and-employment-2024-34.htm) | `15.8` | A |
| Brasil: 33 mil empregos, +1,6%; software, +3,7% | [Tele.Síntese](https://telesintese.com.br/brasscom-projeta-33-mil-vagas-clt-em-tic/) | `33 mil` e `3,7%` | B |
| Gupy: entrada de 34,4% para 31,5%; sênior e liderança de 38% para 41,4% | [IT Forum](https://itforum.com.br/noticias/ia-programadores-juniores-mercado/) | `34,4%` | B |
| Jovens em ocupações expostas: cerca de 5% menos chance de emprego | [Olhar Digital, sobre estudo do FGV Ibre](https://olhardigital.com.br/2026/04/19/inteligencia-artificial/ia-ja-reduz-emprego-e-renda-de-jovens-brasileiros-diz-estudo/) | `cerca de 5% menos` | B |
| IBM vai triplicar vagas de entrada nos EUA | [CIO](https://www.cio.com/article/4134276/ibm-looks-beyond-short-term-ai-gains-tripling-entry-level-hiring.html) | `tripling its entry level hiring` | B |
