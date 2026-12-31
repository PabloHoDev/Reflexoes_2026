# A IA está apagando o programador? Fui procurar a resposta nos dados

![Capa: a palavra "programador" com as últimas letras se apagando](capa.png)

Em outubro de 2023, a melhor IA avaliada num teste com problemas reais de código [resolvia 1,96% deles](https://arxiv.org/abs/2310.06770). Em setembro de 2026, numa versão revisada do mesmo teste, a melhor [chegou a 97%](https://www.vals.ai/benchmarks/swe_bench_verified).

Se programar fosse só isso, a profissão já teria acabado. Só que o número de desenvolvedores nos Estados Unidos não caiu. Um estudo da Universidade de Boston calcula [mais de 400 mil a mais](https://sites.bu.edu/tpri/2026/04/07/why-hasnt-ai-killed-the-software-developer-jobs/) entre o lançamento do ChatGPT e fevereiro de 2026.

As duas coisas aconteceram ao mesmo tempo, e é essa contradição que me interessa. A pergunta deste estudo é direta: a IA está, aos poucos, tornando o programador desnecessário?

Separei o que aponta para o sim, o que aponta para o não e o que ninguém sabe ainda. A minha resposta está no fim, com o grau de confiança de cada parte e o que me faria mudar de ideia.

Dois avisos antes. Quase todos os dados bons são dos Estados Unidos, e o Brasil tem uma seção própria, com menos informação. E usei IA (o Claude, da Anthropic) para localizar fontes, organizar os dados e fazer os cálculos. A Anthropic vende IA para programar, então tem interesse no assunto. Por isso cada número tem link, e as bases com o código dos cálculos ficam [neste repositório](https://github.com/PabloHoDev/Reflexoes_2026).

## A promessa é mais velha do que parece

A inteligência artificial aparece com esse nome na [proposta de Dartmouth](http://jmc.stanford.edu/articles/dartmouth.html), de 1955, para um encontro no verão de 1956. Em 1957 a IBM lançou o [Fortran](https://www.ibm.com/history/fortran), que livrou muita gente de escrever em linguagem de máquina. Em 1982, James Martin publicou um livro chamado [Application Development Without Programmers](https://libcat.library.tamu.edu/Record/in00000072627), "desenvolvimento de aplicações sem programadores".

Quarenta e quatro anos depois, ainda há programadores. Isso não prova que desta vez será igual. Mostra que ferramenta melhor e menos programador são duas coisas diferentes, e que a segunda precisa ser medida.

O que mudou de patamar foi recente. Em 2017 saiu o artigo que criou a [arquitetura Transformer](https://arxiv.org/abs/1706.03762), base dos modelos atuais. Em 2021 veio a prévia do [GitHub Copilot](https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/), que completava código dentro do editor. Em 30 de novembro de 2022, o [ChatGPT](https://openai.com/index/chatgpt/). Hoje os agentes recebem uma tarefa, mexem em vários arquivos e abrem o Pull Request sozinhos.

## O que aponta para o sim

A IA já escreve boa parte do código novo. O Google diz que [75% do código novo da empresa](https://blog.google/intl/pt-br/produtos/nas-nuvens/cloud-next-2026-sundar-pichai/) é gerado por IA e aprovado por engenheiros, contra 50% alguns meses antes. É número da própria empresa, que vende IA, e "gerado por IA" não tem uma definição única. No GitHub, [um em cada três Pull Requests](https://www.cnbc.com/2026/10/11/ai-software-developer-jobs.html) já envolve um agente. Um ano antes, era menos de um em dez.

As empresas também passaram a citar a IA quando demitem. Nos Estados Unidos, ela foi o motivo declarado de [142.393 cortes anunciados em 2026](https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf) até novembro, 21% do total e 160% a mais que no mesmo período de 2025. Isso soma todos os setores, não só tecnologia. E é o que a empresa declarou. Dizer ao investidor "estamos adotando IA" soa melhor do que "contratamos demais".

O sinal mais incômodo vem de dois economistas do Federal Reserve, o banco central americano. Eles calcularam que o emprego em ocupações com muita programação cresce [cerca de 3 pontos percentuais a menos por ano](https://www.federalreserve.gov/econres/feds/files/2026018pap.pdf) do que cresceria sem um choque próprio da ocupação desde o ChatGPT. Numa conta de guardanapo, feita por eles, são uns 500 mil empregos que deixaram de surgir. Os autores avisam que isso não prova que a IA eliminou 500 mil vagas.

## O que aponta para o não

O mesmo estudo do Fed mostra que esse emprego continua crescendo, só que mais devagar. É por isso que ele convive com os 400 mil desenvolvedores a mais: um mede o total, o outro mede quanto faltou para a tendência antiga. As definições de "quem programa" também não são idênticas.

E os 400 mil pedem cautela. Nas tabelas que o governo americano usa para projetar o emprego, os desenvolvedores eram [1,69 milhão em 2023](https://www.bls.gov/opub/ted/2025/ai-impacts-in-bls-employment-projections.htm) e [1,72 milhão em 2025](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm). É crescimento, mas pequeno. As contagens usam métodos e períodos diferentes, então não dá para subtrair uma da outra. O que dá para afirmar é que nenhuma das duas mostra a profissão encolhendo.

O economista James Bessen, da Universidade de Boston, [explica o mecanismo](https://sites.bu.edu/tpri/files/2026/04/TPRI_Report_SW_developers.pdf). De 2022 a 2025, a produção de software por desenvolvedor cresceu 6% ao ano. Só que a produção total cresceu 9,3%. Quando fazer software fica mais barato, as empresas pedem mais software. Ele faz a ressalva que considero a mais importante do estudo: na indústria têxtil isso funcionou por mais de um século, até a demanda saturar. Aí o emprego caiu.

E as vagas? Aqui está o gráfico que mais circula fora de contexto.

![Gráfico 1: vagas de software nos EUA, 2020 a 2026](grafico-1-vagas.png)

O índice do Indeed para vagas de software saiu de 234 em fevereiro de 2022 para 61 em maio de 2025. Quem mostra só isso conclui que a IA acabou com o mercado. Mas o ChatGPT foi lançado em 30 de novembro de 2022, e naquele dia o índice já estava em 143. Pelas minhas contas, cerca de metade da queda aconteceu antes de ele existir: 53% usando o valor de cada dia, 49% usando a média de cada mês.

O mais provável é que essa primeira metade seja ressaca da contratação exagerada da pandemia, num período de alta dos juros. Desde o fundo do poço, as vagas subiram 35% e chegaram a 82 em 11 de dezembro de 2026. Continuam 18% abaixo do nível de antes da pandemia, enquanto o conjunto de todas as vagas está 7% acima. Ou seja: recuperou parte, e ainda está mal.

## Produtividade: a parte que ninguém mediu direito

O primeiro experimento famoso, com o Copilot, encontrou desenvolvedores [55,8% mais rápidos](https://arxiv.org/abs/2302.06590). Era uma tarefa única: escrever um servidor HTTP em JavaScript.

Em 2025, o instituto METR testou gente experiente em projetos que ela já conhecia. Resultado: [19% mais lentos com IA](https://arxiv.org/abs/2507.09089), achando que estavam mais rápidos. Muita gente ainda cita esse número como se valesse para hoje. Não vale. Em fevereiro de 2026 o próprio METR [publicou dados novos](https://metr.org/blog/2026-02-24-uplift-update/) que sugerem ganho, mas a margem de erro inclui o zero, e o instituto diz que o resultado não é confiável. Um dos motivos: de 30% a 50% dos participantes deixaram de enviar tarefas que não queriam fazer sem IA.

Do lado da qualidade, a Veracode testou mais de 100 modelos e viu falha de segurança em [cerca de 44% das tarefas](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk), quase o mesmo que um ano antes. Ela vende segurança, então tem interesse em achar problema. A pesquisa DORA, do Google, com quase 5 mil profissionais, vai na mesma direção: mais IA vem junto com [mais entregas e menos estabilidade](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report).

Talvez por isso só [6,6% dos desenvolvedores](https://survey.stackoverflow.co/2026/) digam ao Stack Overflow que confiam na IA para muitas tarefas, inclusive decisões importantes. A resposta mais comum, com 48%, foi: confio quando consigo verificar com facilidade. Verificar é trabalho, e alguém precisa saber fazer.

## A média esconde quem está perdendo

Até aqui, dá para sair tranquilo. Este é o gráfico que me tirou a tranquilidade.

![Gráfico 2: emprego de desenvolvedores nos EUA por faixa etária](grafico-2-idade.png)

O laboratório de economia digital de Stanford acompanha uma amostra de empresas que usam a folha de pagamento da ADP nos Estados Unidos. Colocando novembro de 2022 como 100, o emprego de desenvolvedores de 22 a 25 anos está em 85. O de 41 a 49 anos está em 123. [A mesma profissão, no mesmo período](https://digitaleconomy.stanford.edu/project/indicators/canaries/).

Você talvez já tenha lido que a queda dos jovens é de 20%. Ela chegou perto de 21% em abril de 2025 e de novo em maio de 2026. Na atualização de 11 de dezembro de 2026, está em 15%. Eu não chamaria de recuperação ainda: em maio de 2025 e em novembro de 2026, quase todas as idades sobem de uma vez, o que pode ser efeito da amostra, e não contratação. A distância entre os mais novos e os mais velhos é o que se mantém.

A IA causou isso? Os autores são os primeiros a dizer que [os dados são descritivos, não causais](https://digitaleconomy.stanford.edu/news/canariesaug26/).

A favor da hipótese: em todas as profissões, a queda se concentra naquelas em que a IA substitui a tarefa, e quase não aparece onde ela ajuda a pessoa. O padrão continua quando eles descontam o efeito dos juros. E veio de contratar menos jovens, mais do que de demitir.

Contra: 43% da queda máxima dos devs jovens já tinha ocorrido em novembro de 2023, quando a IA mal passava daqueles 2% no teste de código. É difícil pôr tudo na conta de uma ferramenta que ainda engatinhava. A diferença entre jovens mais e menos expostos à IA também aparece [maior nessa amostra do que nas pesquisas nacionais](https://digitaleconomy.stanford.edu/news/canariesaug26/). Os próprios autores escrevem que as quedas mais antigas devem ter, ao menos em parte, [outras causas](https://digitaleconomy.stanford.edu/news/canaries-interest-rates-and-timinga-more-on-recent-drivers-of-employment-changes-for-young-workers).

## Profissão por profissão

"Programador" virou uma palavra grande demais. O governo americano separa as ocupações e projeta o emprego de cada uma até 2035.

![Gráfico 3: projeção de emprego por profissão, 2025 a 2035](grafico-3-profissoes.png)

Programador, no sentido estrito. É quem transforma em código o que outra pessoa projetou. Projeção: [queda de 7%](https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm). O texto oficial fala em automação das tarefas repetitivas. É a única da lista com queda relevante. Duas ressalvas: é um grupo pequeno, de 110 mil empregos contra 1,7 milhão de desenvolvedores, e a queda não começou agora. Dois anos atrás, a projeção era até pior, de [9,6%](https://www.bls.gov/opub/mlr/2024/article/industry-and-occupational-employment-projections-overview-and-highlights-2023-33.htm).

Desenvolvedor de software. É quem projeta a solução, e muitas vezes também escreve o código. Projeção: [alta de 10%](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm), contra 3% da média de todas as ocupações. Um detalhe pouco comentado: essa previsão vem encolhendo. Era de [17,9% para 2023 a 2033](https://www.bls.gov/opub/ted/2025/ai-impacts-in-bls-employment-projections.htm) e de [15,8% para 2024 a 2034](https://www.bls.gov/ted/2026/artificial-intelligence-information-technology-and-employment-2024-34.htm).

Desenvolvedor web. [Alta de 4%](https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm), e o governo diz que a IA pode frear esse crescimento.

Analista de qualidade (QA). Alta de 6%. Se a IA escreve mais código, alguém precisa testar mais código.

Cientista de dados. [Alta de 35%](https://www.bls.gov/ooh/math/data-scientists.htm), a maior da lista. As vagas de hoje contam outra história, como mostro no próximo item.

Analista e engenheiro de dados. O governo americano não tem uma linha própria para eles nessa lista, então usei as vagas do Indeed na categoria "dados e analytics". Elas estão 38% abaixo do nível de antes da pandemia e subiram só 7% desde o piso, em janeiro de 2026. Software subiu 35% desde o seu. Para quem é da área de dados, como eu, foi a surpresa ruim da pesquisa: o futuro projetado é ótimo, e o presente está pior que o do desenvolvimento.

Banco de dados. O [administrador fica parado](https://www.bls.gov/ooh/computer-and-information-technology/database-administrators.htm), porque a nuvem assumiu parte da operação. O arquiteto, que decide como o dado é organizado, cresce 9%.

Segurança da informação. [Alta de 21%](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm). O governo cita o próprio uso de IA como motivo.

Projeção não é medição, e pode errar feio. Mesmo assim há um padrão: encolhe ou estaciona quem executa uma especificação pronta, e cresce quem decide, protege ou responde pelo resultado.

## E no Brasil?

A Brasscom projetava para 2026 cerca de [33 mil empregos novos com carteira assinada](https://telesintese.com.br/brasscom-projeta-33-mil-vagas-clt-em-tic/) em tecnologia, alta de 1,6%. No software, 3,7%. A entidade, que representa empresas do setor, afirma não haver evidência de redução sistêmica de empregos.

Na entrada da carreira, o tom muda. Na Gupy, as vagas iniciais de TI e dados [recuaram cerca de 11%](https://itforum.com.br/noticias/ia-programadores-juniores-mercado/) entre janeiro e agosto de 2026, contra o mesmo período de 2025. A fatia delas caiu de 34,4% em 2023 para 31,5%, enquanto sênior e liderança subiram de 38% para 41,4%. A ressalva é da própria Gupy: 2025 foi o melhor ano da série para iniciantes, e um ano só não faz tendência. É também uma plataforma só, não o mercado inteiro.

Um estudo do FGV Ibre, com dados do IBGE e de todas as profissões, encontrou algo parecido com Stanford. Jovens de 18 a 29 anos nas ocupações mais expostas à IA têm [cerca de 5% menos chance de estar empregados](https://olhardigital.com.br/2026/04/19/inteligencia-artificial/ia-ja-reduz-emprego-e-renda-de-jovens-brasileiros-diz-estudo/). O autor pede cautela, porque a janela de dados ainda é curta.

## Então, a IA está tornando o programador desnecessário?

Minha resposta: a profissão, não. Uma parte do trabalho está perdendo espaço, e desconfio que era por ela que muita gente entrava.

O programador não está ficando desnecessário hoje. Confiança alta. O emprego total não encolheu, as vagas voltaram a subir e a projeção oficial é de crescimento acima da média. Quem afirma que a profissão acabou está falando do futuro como se fosse medição.

Transformar especificação pronta em código está perdendo espaço como profissão. Confiança média. Apontam para isso a projeção de queda para o programador no sentido estrito e o volume de código que já sai da IA. Mas essa queda é anterior à IA generativa, então o mais provável é que ela acelere o processo, e não que o tenha criado. Que essa fosse a porta de entrada da área é leitura minha: a estatística não separa programador iniciante de experiente.

Ficou mais difícil entrar. Confiança média para alta no fato, média na causa. A IA provavelmente contribui, principalmente de 2024 em diante, mas a ressaca da pandemia veio antes e pesa na conta.

Daqui a dez anos? Não sei, e os dados também não. Se a demanda por software continuar crescendo mais rápido que a produtividade, sobra trabalho. Se saturar, como a do tecido, falta. Nenhuma fonte que li consegue dizer quando ou se isso acontece.

O que me faria mudar de ideia:

1. O emprego de desenvolvedores acima de 35 anos começar a cair. Hoje ele sobe.
2. A projeção oficial para desenvolvedores, que já foi de 17,9% para 10%, ficar abaixo da média das profissões.
3. A fatia de vagas iniciais na Gupy cair por mais dois anos seguidos.
4. Empresas passarem a publicar código sem aprovação humana, com a taxa de falhas de segurança caindo junto.

Vou voltar a esses quatro pontos quando os dados forem atualizados.

O que mais me preocupa não está em nenhum gráfico. Todo sênior foi júnior antes. Se as empresas pararem de formar gente porque a IA faz a tarefa simples, quem vai revisar o código da IA em 2035? A IBM parece ter feito essa conta e anunciou que vai [triplicar as contratações de entrada](https://www.cio.com/article/4134276/ibm-looks-beyond-short-term-ai-gains-tripling-entry-level-hiring.html) nos Estados Unidos em 2026.

A sua empresa contratou algum júnior este ano? O que ele faz hoje que a IA não faz?

## Limites deste estudo

- Vaga anunciada não é emprego, e anúncio de demissão não é demissão.
- Os testes de 1,96% e 97% não são idênticos: o segundo usa um recorte revisado de 500 problemas. Ele também está [contaminado](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), porque os modelos podem ter visto parte das respostas no treinamento. O avanço é real; o tamanho exato, não dá para cravar.
- Os dados de Stanford vêm de empresas que usam a ADP e são dos Estados Unidos. A suspeita de efeito da amostra nos saltos de maio de 2025 e novembro de 2026 é leitura minha do gráfico, não informação dos autores.
- O estudo do FGV Ibre foi lido na cobertura da imprensa, porque o PDF original estava fora do ar na consulta. Os dados da Gupy, da Brasscom e do GitHub também vêm de reportagens.
- Dados consultados em 30 e 31 de dezembro de 2026. Índices do Indeed e de Stanford são revisados com frequência.
