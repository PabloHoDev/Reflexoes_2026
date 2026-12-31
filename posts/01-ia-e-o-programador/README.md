# A IA está tornando o programador desnecessário?

Estudo com dados públicos sobre o efeito da IA nas profissões de software e dados. Resposta curta: a profissão, hoje, não. Uma parte do trabalho está perdendo espaço, e a entrada na carreira ficou mais difícil. O argumento completo está em [medium/artigo.md](medium/artigo.md).

## O que tem aqui

| Arquivo | Para quê |
|---|---|
| [medium/](medium/publicacao.md) | Artigo completo, capa, três gráficos e o passo a passo da publicação |
| [fontes.md](fontes.md) | Cada número, o link e o trecho para conferir |
| [linkedin/](linkedin/README.md) | Série de 4 posts: a capa e um para cada gráfico |
| [instagram/](instagram/legenda.md) | Carrossel de 7 cards e legenda |
| `dados/` | Bases usadas nos gráficos e indicadores calculados |
| `scripts/` | Cálculo, geração das imagens e conferência |

## Ordem de publicação

1. Medium: publicar o artigo e copiar o link.
2. LinkedIn: publicar a série de 4 posts, com o link no primeiro comentário de cada um.
3. Instagram: trocar o link da bio e publicar o carrossel, junto do último post da série.

## Método

1. Preferir a fonte primária: série bruta, estudo original ou órgão oficial. Imprensa só quando a fonte não abriu, e isso está dito no artigo.
2. Apontar o interesse de quem publica o número. Google, Anthropic e Veracode vendem produto relacionado.
3. Separar medição, projeção e opinião.
4. Dar um grau de confiança a cada conclusão e dizer o que a derrubaria.

## Bases

| Base | Origem | Consulta |
|---|---|---|
| `vagas-indeed-eua.csv` | [Indeed Hiring Lab](https://github.com/hiring-lab/job_postings_tracker) (CC BY 4.0), parte via [FRED](https://fred.stlouisfed.org/series/IHLIDXUSTPSOFTDEVE) | 30/12/2026 |
| `emprego-devs-por-idade-eua.csv` | [Stanford Digital Economy Lab](https://digitaleconomy.stanford.edu/project/indicators/canaries/), dados da ADP, versão de 11/12/2026 | 30/12/2026 |
| `projecoes-bls-2025-2035.csv` | [Bureau of Labor Statistics](https://www.bls.gov/ooh/), edição de 30/11/2026 | 30/12/2026 |

## Como reproduzir

Precisa de Node 22 ou mais novo. As imagens usam o Edge e o `playwright-core`.

```bash
node scripts/analise.mjs            # recalcula dados/indicadores.json
node scripts/conferir.mjs --links   # compara os textos com os dados e testa os links
FOTO=foto.jpeg PLAYWRIGHT_CORE=caminho/playwright-core node scripts/gerar-imagens.cjs
```

Sem `FOTO`, os cards do Instagram são pulados. A foto não fica no repositório.
