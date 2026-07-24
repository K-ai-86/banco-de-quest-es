import React, { useState, useMemo, useEffect, useRef } from "react";
import { ChevronLeft, Check, X, ArrowRight, RotateCcw, Shuffle, BookOpen } from "lucide-react";

const QUESTIONS_DATA = [{"chapter": 1, "title": "Fundamentos de Turismo", "questions": [{"question": "A Sociedade das Nações (SDN), em 1937, apresentou a primeira definição oficial de turista, adotando como critério central:", "options": ["A finalidade cultural da viagem.", "O deslocamento a um país diferente do de residência por, no mínimo, 24 horas.", "A ausência de atividade remunerada no destino.", "A distinção entre visitante e excursionista.", "O limite máximo de permanência de seis meses."], "answer": "B", "explanation": "A SDN definiu, em 1937, o turista como quem viaja para um país diferente do de residência por, no mínimo, 24 horas — primeira definição oficial adotada internacionalmente."}, {"question": "De acordo com a definição da Comissão de Estatística da ONU de 1993, ainda em uso, um \"visitante do dia\" (ou excursionista) é aquele que:", "options": ["Pernoita ao menos uma noite no local visitado.", "Não pernoita no local visitado.", "Exerce atividade remunerada no destino.", "Permanece por mais de 12 meses no local visitado.", "É necessariamente um viajante internacional."], "answer": "B", "explanation": "O visitante do dia (excursionista) é, por definição, aquele que não pernoita no local visitado; é o pernoite que distingue o turista do excursionista na definição de 1993."}, {"question": "Segundo Requixa (1980), o tempo do homem moderno se divide em tempo biológico, tempo de trabalho e tempo livre. Dentro do tempo livre, o tempo de turismo está subordinado a qual categoria mais ampla?", "options": ["Tempo morto.", "Tempo comprometido.", "Tempo de lazer.", "Tempo desocupado.", "Tempo biológico."], "answer": "C", "explanation": "A hierarquia é: tempo livre → tempo de lazer → tempo de turismo/recreação/entretenimento. O turismo é uma forma específica de uso do tempo de lazer."}, {"question": "Sobre as diferenças entre recreação e entretenimento (Lohmann & Netto, 2011), é correto afirmar que:", "options": ["Ambos exigem pagamento e audiência.", "A recreação exige audiência; o entretenimento, não.", "O entretenimento exige audiência e é uma atividade paga; a recreação, não.", "Não há diferença conceitual entre os dois termos.", "Apenas a recreação está associada ao tempo livre."], "answer": "C", "explanation": "Segundo Lohmann & Netto (2011), o entretenimento se distingue da recreação por exigir audiência e ser uma atividade paga; a recreação não exige nenhuma das duas condições."}, {"question": "Cohen (1974) definiu o turista enfatizando, sobretudo, qual elemento como motivação central?", "options": ["A busca por lucro financeiro.", "A busca por prazer, novidade e mudança de experiência.", "A obrigatoriedade de pernoite em meio de hospedagem.", "O deslocamento superior a 300 km.", "A exigência de visto internacional."], "answer": "B", "explanation": "Cohen (1974) enfatiza a busca por prazer, novidade e mudança de experiência como elemento central da motivação turística, em contraposição a definições puramente econômicas."}, {"question": "De acordo com Cunha (2009), \"viajante\" é a categoria mais ampla de deslocamento humano. Segundo essa classificação, os viajantes se dividem em:", "options": ["Turistas e excursionistas, apenas.", "Visitantes e não visitantes.", "Emissores e receptores.", "Nacionais e internacionais.", "Individuais e coletivos."], "answer": "B", "explanation": "Para Cunha (2009), viajantes dividem-se em visitantes (que entram nas estatísticas de turismo, subdivididos em turistas e excursionistas) e não visitantes (que não entram)."}, {"question": "Ainda sobre a classificação de viajantes, são exemplos de \"não visitantes\" — ou seja, não entram nas estatísticas oficiais de turismo:", "options": ["Turistas e excursionistas.", "Passageiros em trânsito, refugiados, diplomatas e imigrantes.", "Turistas de negócios e turistas de lazer.", "Visitantes do dia e turistas domésticos.", "Turistas de massa e turistas de elite."], "answer": "B", "explanation": "Passageiros em trânsito, refugiados, diplomatas, estudantes, imigrantes e nômades são exemplos de \"não visitantes\", não computados nas estatísticas de turismo."}, {"question": "Na tipologia de Valene Smith (1977), o turista do tipo \"explorador\" caracteriza-se por:", "options": ["Fluxo contínuo e mínima capacidade de adaptação ao destino.", "Volume muito limitado e capacidade total de adaptação, buscando um destino intocado.", "Serviço pré-organizado e padronizado, semelhante ao turista charter.", "Expectativa de comodidades idênticas ao lugar de origem.", "Fluxo constante com busca por autenticidade em pequenos grupos."], "answer": "B", "explanation": "O explorador tem volume muito limitado, capacidade de adaptação total e busca um destino intocado — é o tipo mais oposto ao turismo de massa na tipologia de Smith."}, {"question": "Segundo a tipologia de Smith (1977), qual é a relação geral entre o volume de turistas e a capacidade de adaptação cultural ao destino?", "options": ["Quanto maior o volume, maior a capacidade de adaptação.", "Não há relação entre volume e capacidade de adaptação.", "Quanto maior o volume, menor tende a ser a capacidade/interesse de adaptação cultural.", "A capacidade de adaptação é sempre mínima, independentemente do volume.", "Apenas o turista de elite apresenta baixa capacidade de adaptação."], "answer": "C", "explanation": "A tabela de Smith mostra uma progressão inversa: quanto maior o volume de turistas, menor a capacidade/interesse de adaptação cultural ao destino, ponto relevante para discutir impactos do turismo de massa."}, {"question": "Cunha (2009) propõe classificar o turismo segundo cinco critérios (denominadores). Assinale a alternativa que apresenta corretamente um desses critérios e sua respectiva classificação:", "options": ["Origem dos visitantes — turismo doméstico/interno, recetor e emissor.", "Grau de liberdade administrativa — turismo balnear e turismo de repouso.", "Duração da permanência — turismo externo passivo e ativo.", "Organização da viagem — turismo dirigido e turismo livre.", "Balança de pagamentos — turismo individual e coletivo."], "answer": "A", "explanation": "Origem dos visitantes é um dos cinco critérios de Cunha (2009), classificando o turismo em doméstico/interno, recetor e emissor. As demais alternativas trocam critérios e classificações que não correspondem entre si no texto."}, {"question": "De acordo com os argumentos apresentados por Bernardo (2013), com base em autores como Crompton (1990) e Sarmento (2008), é correto afirmar que o turismo:", "options": ["É uma indústria única, com linha de montagem própria.", "É um setor econômico isolado, delimitado por bens e serviços exclusivos.", "É uma ciência consolidada, com epistemologia e linguagem universal próprias.", "Não é indústria, nem setor econômico isolado, nem ciência, mas pode ser tratado como atividade e fenômeno/sistema.", "É exclusivamente um fenômeno de marketing, sem relação com outras indústrias."], "answer": "D", "explanation": "Bernardo (2013), apoiado em Crompton e Sarmento, rejeita os rótulos de indústria, setor econômico isolado e ciência, propondo tratar o turismo como atividade (majoritariamente econômica, mas também social) e/ou fenômeno/sistema."}, {"question": "No Brasil, segundo Beni (2006), qual foi o marco institucional central da política de turismo recente, precedido pela profissionalização da gestão pública a partir de 1995?", "options": ["A criação da EMBRATUR em 1966.", "A criação do Ministério do Turismo em 2003.", "A promulgação da Constituição de 1988.", "A criação do PRODETUR na década de 1970.", "A realização da Copa do Mundo de 2014."], "answer": "B", "explanation": "A criação do Ministério do Turismo em 2003 é apontada por Beni como o marco institucional central, precedida pela profissionalização da gestão pública do setor a partir de 1995 (EMBRATUR, sob Caio Luiz de Carvalho)."}, {"question": "Beni (2006) defende um modelo de gestão do turismo baseado na articulação entre distintos atores. Esse modelo é conhecido como:", "options": ["Gestão centralizada e estatal (top-down).", "Gestão compartilhada, envolvendo poder público, setor privado, agências de desenvolvimento regional e comunidades locais.", "Gestão exclusivamente privada, sem participação estatal.", "Gestão terceirizada a organismos internacionais.", "Gestão baseada unicamente em incentivos fiscais federais."], "answer": "B", "explanation": "Beni propõe superar a visão puramente estatal (top-down) por meio de um modelo de gestão compartilhada, envolvendo poder público, setor privado, ADRs e comunidades locais."}, {"question": "Segundo a classificação apresentada por Andrade (2002) e Barreto (1995, 2001) quanto às \"formas\" de turismo, a modalidade em que o turista permanece hospedado em um único núcleo receptivo, ainda que realize excursões a outros lugares, é denominada:", "options": ["Turismo itinerante.", "Turismo extensivo.", "Turismo intensivo ou estacionário.", "Turismo organizado.", "Turismo social."], "answer": "C", "explanation": "O turismo intensivo ou estacionário mantém o turista hospedado em um único receptivo, mesmo realizando excursões, reduzindo custos e tempo de deslocamento (fórmula V = d + p, com predomínio da permanência)."}, {"question": "Quanto à classificação do turismo segundo a amplitude das viagens, o turismo que ocorre tipicamente em um raio de 200 a 300 km da residência do turista, dentro do mesmo país, é chamado de:", "options": ["Turismo local.", "Turismo regional.", "Turismo doméstico.", "Turismo internacional.", "Turismo intermediário."], "answer": "B", "explanation": "O turismo regional envolve deslocamentos a outras regiões do mesmo país, tipicamente entre 200 e 300 km da residência do turista, distinguindo-se do turismo local (mesma região) e do doméstico (qualquer distância dentro do país)."}]}, {"chapter": 2, "title": "Políticas Públicas para o Turismo no Brasil", "questions": [{"question": "Segundo Cruz (2002), são três as formas clássicas de intervenção do Estado sobre o setor turístico. Assinale a alternativa que apresenta corretamente essas formas:", "options": ["Participação, indução e controle.", "Regulação, fiscalização e fomento.", "Planejamento, execução e avaliação.", "Centralização, descentralização e municipalização.", "Financiamento, promoção e monitoramento."], "answer": "A", "explanation": "Cruz (2002) descreve três formas clássicas de intervenção do Estado: participação (atuação direta), indução (incentivos) e controle (regulação da iniciativa privada)."}, {"question": "O Decreto-Lei n. 55, de 18 de novembro de 1966, é considerado o marco fundador da política de turismo no Brasil porque:", "options": ["Extinguiu o CNTur e transferiu suas atribuições à Embratur.", "Criou o Conselho Nacional de Turismo (CNTur), a Embratur e definiu a primeira Política Nacional de Turismo.", "Liberalizou o setor, extinguindo a obrigatoriedade de registro das empresas turísticas.", "Criou o Ministério do Turismo.", "Instituiu a Lei Geral do Turismo."], "answer": "B", "explanation": "O Decreto-Lei n. 55/1966 é o marco fundador: criou o CNTur, a Embratur e a primeira Política Nacional de Turismo, no governo Castelo Branco, adotando o termo \"indústria do turismo\"."}, {"question": "A Lei n. 8.181, de 28 de março de 1991, promoveu uma reestruturação institucional importante ao:", "options": ["Criar o Ministério do Turismo.", "Extinguir o CNTur e reestruturar a Embratur como Instituto Brasileiro de Turismo, autarquia especial vinculada à Presidência da República.", "Instituir o Programa de Regionalização do Turismo.", "Criar o PRODETUR/NE.", "Regulamentar a profissão de guia de turismo."], "answer": "B", "explanation": "A Lei n. 8.181/1991 revogou o decreto de 1966, extinguiu o CNTur (transferindo suas atribuições à Embratur) e reestruturou a Embratur como Instituto Brasileiro de Turismo, autarquia especial vinculada à Presidência."}, {"question": "O PRODETUR/NE, criado em 1991, tinha como característica de financiamento:", "options": ["100% de recursos do Tesouro Nacional.", "60% do Banco Interamericano de Desenvolvimento (BID) e 40% de contrapartida de estados e União.", "100% de recursos do Banco Mundial.", "50% de capital privado e 50% de recursos municipais.", "Recursos exclusivos da Embratur."], "answer": "B", "explanation": "O PRODETUR/NE foi financiado com 60% de recursos do BID e 40% de contrapartida de estados e União, com participação de quatro ministérios e da Presidência da República."}, {"question": "Na segunda fase do PRODETUR/NE, o repasse financeiro aos municípios passou a ser condicionado à elaboração de qual documento, com o objetivo de amenizar impactos socioambientais negativos observados na primeira fase?", "options": ["Plano Nacional de Turismo (PNT).", "Plano de Desenvolvimento Integrado do Turismo Sustentável (PDITS).", "Plano Plurianual (PPA).", "Plano Aquarela.", "Zoneamento Ecológico-Econômico (ZEE)."], "answer": "B", "explanation": "Na segunda fase (PRODETUR/NE II), o repasse passou a exigir a elaboração do PDITS (Plano de Desenvolvimento Integrado do Turismo Sustentável) pelos municípios interessados."}, {"question": "O Programa Nacional de Municipalização do Turismo (PNMT), criado em 1994, incentivou a criação de qual instância de participação em escala municipal?", "options": ["Grupos de Governança Regional do Turismo.", "Fóruns Estaduais de Turismo.", "Conselhos Municipais de Turismo (CMT).", "Câmaras Temáticas do CNT.", "Agências de Desenvolvimento Regional (ADRs)."], "answer": "C", "explanation": "O PNMT incentivou a criação dos Conselhos Municipais de Turismo (CMT), com representantes do poder público, empresas privadas e sociedade civil."}, {"question": "Segundo Endres (2002) e Cavalcanti e Hora (2002), a condução do PNMT permaneceu, na prática:", "options": ["Totalmente descentralizada e democrática, sem interferência da Embratur.", "Centralizada nas mãos da Embratur, o que limitou seu caráter efetivamente participativo.", "Sob controle exclusivo dos Conselhos Municipais de Turismo.", "Vinculada diretamente ao Ministério do Turismo, ainda inexistente à época.", "Financiada majoritariamente pelo setor privado, sem participação estatal."], "answer": "B", "explanation": "Endres (2002) e Cavalcanti e Hora (2002) apontam que, apesar do discurso participativo, a condução do PNMT permaneceu centralizada na Embratur, limitando seu caráter efetivamente democrático."}, {"question": "O Plano Aquarela, elaborado pela Embratur em 2005, tem como principal finalidade:", "options": ["Regulamentar a profissão de guia de turismo.", "Orientar as estratégias de marketing turístico internacional do Brasil, definindo mercados prioritários de atuação.", "Estabelecer o cadastro nacional de prestadores de serviços turísticos.", "Criar o Sistema Nacional de Turismo.", "Definir os Destinos Indutores do Desenvolvimento Turístico Regional."], "answer": "B", "explanation": "O Plano Aquarela (2005) orienta as estratégias de marketing turístico internacional do Brasil, definindo mercados prioritários com base em volume de emissores, receitas, acessibilidade e afinidades culturais."}, {"question": "Em relação às metas do Plano Nacional de Turismo (PNT) 2003–2007, o balanço do período seguinte revelou que:", "options": ["Todas as metas foram plenamente alcançadas ou superadas.", "O número de turistas estrangeiros superou a meta de 9 milhões.", "As metas de turistas estrangeiros, divisas e empregos gerados não foram plenamente alcançadas.", "A meta de passageiros em voos domésticos foi a única não cumprida.", "As divisas geradas superaram os 8 bilhões de dólares previstos."], "answer": "C", "explanation": "O balanço revelou que as metas de turistas estrangeiros (9 milhões previstos vs. 5 milhões alcançados), divisas (US$ 8 bi vs. US$ 4,3 bi) e empregos (1,2 milhão vs. 890 mil) não foram plenamente atingidas."}, {"question": "A Lei n. 11.771, de 17 de setembro de 2008 — conhecida como Lei Geral do Turismo —, é considerada um marco por:", "options": ["Ter sido a primeira norma federal a tratar do turismo no Brasil.", "Regulamentar exclusivamente a atuação da Embratur no exterior.", "Estabelecer, de forma mais abrangente, as normas da Política Nacional de Turismo, incluindo cadastramento, classificação e fiscalização dos prestadores de serviços turísticos.", "Criar o Conselho Nacional de Turismo (CNTur).", "Extinguir o Ministério do Turismo."], "answer": "C", "explanation": "A Lei n. 11.771/2008 (Lei Geral do Turismo) foi, pela primeira vez, uma disciplina mais abrangente do setor, incluindo cadastramento, classificação e fiscalização dos prestadores de serviços turísticos."}, {"question": "Em 2004, o Programa Nacional de Municipalização do Turismo (PNMT) foi substituído por qual programa, que passou a priorizar a escala regional?", "options": ["PRODETUR.", "Programa de Regionalização do Turismo (PRT).", "Plano Aquarela.", "PROECOTUR.", "Programa Avança Brasil."], "answer": "B", "explanation": "Em 2004, o PNMT foi substituído pelo Programa de Regionalização do Turismo (PRT), que priorizou a escala regional em vez da municipal."}, {"question": "Segundo o texto, o Programa de Regionalização do Turismo (PRT) assenta-se em quatro princípios básicos. Assinale a alternativa que os apresenta corretamente:", "options": ["Centralização, uniformização, fiscalização e controle.", "Participação, sustentabilidade, integração e descentralização.", "Planejamento, execução, monitoramento e avaliação.", "Financiamento, promoção, qualificação e infraestrutura.", "Regulação, indução, participação e controle."], "answer": "B", "explanation": "Os quatro princípios do PRT são: participação, sustentabilidade, integração e descentralização."}, {"question": "O Programa de Regionalização do Turismo definiu, com base em processo participativo, um conjunto de destinos priorizados. De acordo com o texto, quantos Destinos Indutores do Desenvolvimento Turístico Regional foram definidos?", "options": ["27.", "65.", "200.", "3.819.", "70."], "answer": "B", "explanation": "Foram definidos 65 Destinos Indutores do Desenvolvimento Turístico Regional, dentro de um universo de 200 regiões turísticas e 3.819 municípios contemplados pelo programa."}, {"question": "O Conselho Nacional de Turismo (CNT), criado pela Medida Provisória n. 2.216-37/2001, é integrado por 70 conselheiros organizados em câmaras temáticas. Qual é o número de câmaras temáticas mencionado no texto?", "options": ["4.", "6.", "9.", "10.", "27."], "answer": "C", "explanation": "O CNT é organizado em 9 câmaras temáticas (financiamento e investimento, infraestrutura, legislação, negociações internacionais, promoção e comercialização, qualificação profissional, regionalização, segmentação, turismo sustentável e infância)."}, {"question": "Segundo Cruz e Sansolo (2003), um dos principais problemas da gestão pública do turismo no Brasil é:", "options": ["O excesso de planos nacionais de turismo publicados anualmente.", "A ausência de uma política pública de turismo objetivamente organizada, congruente e publicizada, distinta dos planos de ação.", "A total inexistência de planos nacionais de turismo desde 1966.", "O excesso de recursos do BID destinados ao setor.", "A eliminação completa da Embratur em 1991."], "answer": "B", "explanation": "Cruz e Sansolo (2003) criticam a ausência de uma política pública de turismo clara, congruente e publicizada, distinta e anterior aos planos de ação (planos nacionais de turismo) que a deveriam operacionalizar."}]}, {"chapter": 3, "title": "Planejamento, Operação e Qualidade de Produtos Turísticos", "questions": [{"question": "De acordo com a Unidade 1 (Desenvolvimento de Produtos Turísticos), o produto turístico resulta da combinação de três componentes. Assinale a alternativa que os apresenta corretamente:", "options": ["Oferta, demanda e mercado.", "Atrativos, equipamentos/serviços turísticos e infraestrutura de apoio.", "Planejamento, programas e projetos.", "Superestrutura, infraestrutura e demanda.", "Introdução, crescimento e maturidade."], "answer": "B", "explanation": "O produto turístico resulta da combinação de atrativos (motivação), equipamentos/serviços turísticos (viabilizam a permanência e o consumo) e infraestrutura de apoio (acesso e condições básicas)."}, {"question": "Na hierarquização de atrativos apresentada na Unidade 2, um atrativo capaz de motivar, por si só, fluxos turísticos internacionais é classificado como:", "options": ["Hierarquia 1.", "Hierarquia 2.", "Hierarquia 3.", "Patrimônio imaterial.", "Realização técnica contemporânea."], "answer": "C", "explanation": "A Hierarquia 3 corresponde ao atrativo excepcional, capaz de motivar sozinho fluxos turísticos internacionais, no topo da escala de hierarquização de atrativos."}, {"question": "Desde 1997, a Unesco reconhece um conceito que amplia significativamente o universo de atrativos turísticos para além do patrimônio \"visível\", incluindo tradições orais, músicas, danças e artes culinárias. Esse conceito é denominado:", "options": ["Capacidade de carga.", "Inventário turístico.", "Patrimônio material.", "Patrimônio intangível (imaterial).", "Superestrutura turística."], "answer": "D", "explanation": "Desde 1997, a Unesco reconhece o patrimônio intangível (imaterial): tradições orais, costumes, línguas, músicas, danças, rituais e artes culinárias transmitidas e recriadas através das gerações."}, {"question": "Segundo a Unidade 3 (Gestão e Operação de Serviços Turísticos), em meios de hospedagem a operação se desdobra em áreas específicas. Assinale a alternativa que apresenta corretamente um desses departamentos e sua função:", "options": ["Governança — responsável pela cozinha e pelo serviço de restaurante.", "Recepção — responsável pela limpeza e conservação de apartamentos.", "Governança — responsável pela limpeza e conservação de apartamentos e áreas sociais.", "Manutenção — responsável pelo check-in e check-out de hóspedes.", "Segurança — responsável pelo planejamento de cardápio."], "answer": "C", "explanation": "A governança é o departamento responsável pela limpeza e conservação de apartamentos e áreas sociais, distinto da recepção (check-in/check-out e reservas)."}, {"question": "Um SLA (Service Level Agreement), mencionado na Unidade 3 a propósito da terceirização de serviços, tem por finalidade:", "options": ["Definir o cardápio de um restaurante terceirizado.", "Estabelecer padrões mínimos de qualidade e prazos entre contratante e prestador terceirizado.", "Classificar hierarquicamente os atrativos turísticos.", "Substituir o inventário turístico de um destino.", "Determinar a hierarquia de cargos da cozinha."], "answer": "B", "explanation": "O SLA define padrões mínimos de qualidade e prazos entre contratante e prestador terceirizado, essencial para preservar a experiência do hóspede mesmo quando o serviço é terceirizado."}, {"question": "Na Unidade 4 (Formatação e Roteirização Turística), um roteiro elaborado no próprio destino, para atender turistas que já chegaram até ele, é classificado como:", "options": ["Roteiro emissivo.", "Roteiro receptivo.", "Roteiro próprio.", "Roteiro de operadora.", "Itinerário rodoviário."], "answer": "B", "explanation": "O roteiro receptivo é elaborado no próprio destino, para atender quem já chegou até ele, em oposição ao roteiro emissivo, elaborado no polo de origem dos turistas."}, {"question": "Segundo a Unidade 5 (Agenciamento de Viagens), a principal diferença entre agência de viagens e operadora turística é que:", "options": ["A agência monta pacotes no atacado; a operadora vende no varejo ao consumidor final.", "A agência atua na venda direta ao consumidor final (varejo); a operadora estrutura e monta pacotes e roteiros (atacado).", "Apenas a operadora pode emitir vouchers.", "Apenas a agência pode negociar diretamente com prestadores no destino.", "Não há diferença entre os dois papéis, sendo termos sinônimos."], "answer": "B", "explanation": "A agência de viagens atua no varejo, vendendo diretamente ao consumidor final; a operadora atua no atacado, estruturando e montando pacotes e roteiros, negociando diretamente com prestadores no destino."}, {"question": "As viagens de familiarização (FAM Tours), mencionadas na Unidade 5, têm como principal objetivo:", "options": ["Reduzir o custo de passagens para turistas de baixa renda.", "Permitir que agentes de viagens conheçam pessoalmente produtos, hotéis e roteiros, qualificando-os para a venda.", "Substituir o inventário turístico de um destino.", "Certificar meios de hospedagem junto ao Inmetro.", "Fiscalizar a atuação de operadoras turísticas."], "answer": "B", "explanation": "As FAM Tours (viagens de familiarização) permitem que agentes de viagens conheçam pessoalmente produtos, hotéis e roteiros, qualificando-os para vender com mais segurança aos clientes."}, {"question": "De acordo com a Unidade 6 (Meios de Hospedagem), o primeiro empreendimento hoteleiro do mundo, o Wekalet-Al-Ghury, surgiu no século XVI em qual cidade?", "options": ["Roma.", "Paris.", "Cairo.", "Lisboa.", "Istambul."], "answer": "C", "explanation": "O Wekalet-Al-Ghury, primeiro empreendimento hoteleiro do mundo, surgiu no século XVI no Cairo, Egito."}, {"question": "Ainda sobre a Unidade 6, modalidades alternativas de hospedagem — como pousadas, albergues, apart-hotéis e campings — são classificadas como:", "options": ["Hotelaria tradicional.", "Extra-hotelaria.", "Governança.", "Superestrutura hoteleira.", "Realizações técnicas contemporâneas."], "answer": "B", "explanation": "Pousadas, albergues, apart-hotéis, campings e hospedagens compartilhadas são classificados como extra-hotelaria, em contraposição à hotelaria tradicional."}, {"question": "Segundo a Unidade 7 (Transportes Turísticos), o serviço de traslado entre um terminal de transporte (aeroporto, rodoviária) e o meio de hospedagem, ou entre pontos do roteiro, é denominado:", "options": ["Modal.", "Itinerário.", "Transfer.", "Voucher.", "FAM Tour."], "answer": "C", "explanation": "O transfer é o traslado entre um terminal (aeroporto, rodoviária) e a hospedagem, ou entre pontos do roteiro, sendo um dos serviços mais sensíveis da operação turística."}, {"question": "Na Unidade 8 (Gestão de Alimentos e Bebidas), o indicador que relaciona o custo dos insumos utilizados ao valor de venda de cada item de cardápio é conhecido pela sigla:", "options": ["SLA.", "CMV.", "PDITS.", "ADR.", "PNT."], "answer": "B", "explanation": "O CMV (Custo de Mercadoria Vendida) relaciona o custo dos insumos ao valor de venda de cada item de cardápio, sendo central ao controle financeiro do departamento de A&B."}, {"question": "Segundo a Unidade 9 (Gastronomia Regional), a gastronomia é apresentada, sobretudo, como:", "options": ["Um processo exclusivamente biológico e nutricional, sem dimensão cultural.", "Uma construção cultural que expressa identidade, história de imigração e pertencimento a um lugar.", "Um atrativo de hierarquia 1, sem relevância para o turismo internacional.", "Um serviço exclusivamente terceirizado em meios de hospedagem.", "Um componente exclusivo da infraestrutura de apoio."], "answer": "B", "explanation": "A gastronomia é apresentada como uma construção cultural, e não apenas nutricional, expressando identidade, história de imigração e pertencimento a um lugar — daí seu reconhecimento como patrimônio imaterial."}, {"question": "De acordo com a Unidade 10 (Qualidade dos Serviços Turísticos), duas características centrais que diferenciam o serviço turístico de um produto industrial e que exigem gestão contínua da qualidade são:", "options": ["Padronização e estocagem.", "Intangibilidade e perecibilidade.", "Hierarquização e classificação.", "Sazonalidade e comensalidade.", "Terceirização e comissionamento."], "answer": "B", "explanation": "Intangibilidade (não pode ser tocado/avaliado antes da prestação) e perecibilidade (impossibilidade de estocagem) são características centrais do serviço turístico que exigem gestão contínua da qualidade."}, {"question": "Na Unidade 11 (Inovação em Produtos Turísticos), o texto alerta para um risco específico da inovação aplicada de forma superficial ou puramente comercial. Esse risco é:", "options": ["O aumento da capacidade de carga dos atrativos.", "A descaracterização de tradições culturais e gastronômicas, comprometendo a autenticidade do atrativo.", "A redução do CMV dos restaurantes hoteleiros.", "O excesso de classificação hoteleira por estrelas.", "A padronização positiva dos fluxogramas de atendimento."], "answer": "B", "explanation": "O texto alerta que inovações aplicadas de forma superficial ou puramente comercial podem levar à descaracterização de tradições culturais e gastronômicas, comprometendo a autenticidade que originalmente atraía o turista."}]}, {"chapter": 4, "title": "Tecnologia da Informação e Inteligência Turística", "questions": [{"question": "Segundo a Unidade 1, o modelo SISTUR, desenvolvido pelo professor Mário Carlos Beni, organiza a atividade turística em duas grandes vertentes. Assinale a alternativa correta:", "options": ["Hardware e software.", "Infraestrutura e superestrutura turística.", "Dado e informação.", "Internet e Intranet.", "Entrada e saída."], "answer": "B", "explanation": "O SISTUR organiza a atividade turística em infraestrutura (estrutura física geral do destino) e superestrutura turística (rede específica de atendimento ao turista), operando como sistemas abertos e retroalimentados."}, {"question": "Na diferenciação entre dado, informação e conhecimento apresentada na Unidade 1, é correto afirmar que:", "options": ["Dado é o resultado da reflexão sobre várias informações.", "Conhecimento é um elemento bruto, ainda não interpretado.", "Informação é um conjunto de dados organizados de forma que produzam sentido para quem os recebe.", "Dado, informação e conhecimento são sinônimos na ciência da informação.", "O conhecimento pode ser inteiramente produzido por máquinas, sem reflexão humana."], "answer": "C", "explanation": "Informação é definida como o conjunto de dados organizados de forma que produzam sentido para quem os recebe; o dado é o elemento bruto ainda não interpretado, e o conhecimento resulta da reflexão sobre várias informações."}, {"question": "Sobre as redes de acesso à informação turística (Unidade 1), a rede de acesso controlado, utilizada para compartilhamento seletivo de informações com parceiros de negócio, é denominada:", "options": ["Internet.", "Intranet.", "Extranet.", "VPN.", "LAN."], "answer": "C", "explanation": "A Extranet é a rede de acesso controlado, usada para partilha seletiva de informações com parceiros de negócio (operadoras, agências, fornecedores), diferente da Internet (aberta) e da Intranet (privada, interna)."}, {"question": "O primeiro sistema de reservas por computador do turismo, fruto de parceria entre a American Airlines e a IBM em 1960, ficou mundialmente conhecido pelo nome de:", "options": ["Amadeus.", "Galileo.", "SABRE.", "Worldspan.", "Abacus."], "answer": "C", "explanation": "O SABRE, fruto da parceria entre American Airlines e IBM em 1960, foi o primeiro grande sistema de reservas por computador do turismo, precursor dos GDS."}, {"question": "Segundo a Unidade 2, o comportamento no qual o próprio viajante pesquisa, compara, reserva e paga por seus serviços turísticos sem intermediação é descrito no texto como:", "options": ["E-business.", "Smart Tour.", "FAM Tour.", "Data Mining.", "Database marketing."], "answer": "B", "explanation": "O Smart Tour descreve o comportamento do viajante contemporâneo que pesquisa, compara, reserva e paga por seus serviços diretamente, com apoio de plataformas digitais, sem depender exclusivamente de intermediários."}, {"question": "Na Unidade 3, a diferença entre software proprietário e software livre está relacionada, sobretudo, a:", "options": ["O tipo de hardware necessário para executá-los.", "As restrições de uso e alteração, sendo o software livre aquele que permite estudar, modificar e compartilhar melhorias.", "O custo de aquisição do hardware.", "A existência ou não de banco de dados associado.", "O tipo de rede (LAN ou WAN) utilizada."], "answer": "B", "explanation": "O software livre permite ao usuário estudar, modificar e compartilhar melhorias (com acesso ao código-fonte), enquanto o proprietário é licenciado e restringe uso e alteração."}, {"question": "De acordo com a Unidade 3, uma rede que usa firewall e túnel seguro sobre a internet para permitir o acesso remoto de colaboradores é classificada como:", "options": ["LAN (rede local).", "WAN (rede remota).", "VPN (rede privada virtual).", "Rede cliente-servidor.", "Extranet."], "answer": "C", "explanation": "A VPN (rede privada virtual) usa firewall e túnel seguro sobre a internet, sendo utilizada para acesso remoto seguro de colaboradores."}, {"question": "Na Unidade 4, a ferramenta que organiza e armazena dados atuais e históricos de uma organização para consulta e geração de relatórios, sem interferir no funcionamento dos sistemas operacionais originais, é denominada:", "options": ["Data Mining.", "Data Warehouse.", "CRM.", "SAD.", "Business Intelligence apenas."], "answer": "B", "explanation": "O Data Warehouse é o repositório de dados atuais e históricos organizados para consulta e relatórios estratégicos, sem interferir nos sistemas operacionais originais — diferente do Data Mining, que analisa e extrai padrões."}, {"question": "Segundo a Unidade 4, o processo de descoberta de padrões, associações e tendências em grandes volumes de dados, permitindo prever comportamentos futuros, é denominado:", "options": ["Data Warehouse.", "Governança de dados.", "Data Mining (mineração de dados).", "Arquitetura de dados.", "Banco de dados organizacionais."], "answer": "C", "explanation": "O Data Mining é o processo de descoberta de padrões, associações e tendências em grandes volumes de dados, permitindo prever comportamentos futuros, distinto do Data Warehouse (que organiza e armazena)."}, {"question": "De acordo com a Unidade 5, a internet nasceu em 1969 a partir de um projeto do Departamento de Defesa dos Estados Unidos conhecido como:", "options": ["TCP/IP.", "HTTP.", "ARPAnet.", "World Wide Web.", "Internet.org."], "answer": "C", "explanation": "A internet nasceu em 1969, no contexto da Guerra Fria, a partir do projeto ARPAnet do Departamento de Defesa dos Estados Unidos, concebido por Paul Baran."}, {"question": "Segundo o relatório da Internet.org (2016) citado na Unidade 5, quatro barreiras explicam desigualdades de acesso à internet entre países e regiões. Assinale a alternativa que apresenta corretamente essas barreiras:", "options": ["Disponibilidade, acessibilidade, relevância e preparação.", "Hardware, software, banco de dados e rede.", "Confidencialidade, integridade, disponibilidade e autenticidade.", "Eficácia, eficiência, excelência e usabilidade.", "B2B, B2C, e-marketplace e e-procurement."], "answer": "A", "explanation": "As quatro barreiras identificadas pelo relatório da Internet.org (2016) são: disponibilidade, acessibilidade, relevância e preparação."}, {"question": "Na Unidade 6, uma operadora que negocia tarifas líquidas de hospedagem diretamente com uma rede hoteleira via plataforma eletrônica é um exemplo do modelo:", "options": ["B2C (Business to Consumer).", "B2B (Business to Business).", "E-marketing.", "E-procurement exclusivamente.", "Smart Tour."], "answer": "B", "explanation": "Esse é um exemplo clássico de B2B (Business to Business): transação eletrônica entre empresas (operadora e rede hoteleira), diferente do B2C, que envolve a venda direta ao consumidor final."}, {"question": "Segundo a Unidade 7, os três pilares fundamentais da segurança da informação são:", "options": ["Hardware, software e banco de dados.", "Confidencialidade, integridade e disponibilidade.", "Eficácia, eficiência e excelência.", "SPT, SIG e SAD.", "E-business, e-commerce e e-marketing."], "answer": "B", "explanation": "Confidencialidade, integridade e disponibilidade formam os três pilares fundamentais da segurança da informação apresentados na Unidade 7."}, {"question": "Na análise SWOT aplicada ao turismo digital (Unidade 7), o cruzamento entre pontos fortes e oportunidades resulta em qual cenário, segundo o texto?", "options": ["Sobrevivência.", "Manutenção.", "Crescimento.", "Desenvolvimento.", "Estagnação."], "answer": "D", "explanation": "O cruzamento entre pontos fortes e oportunidades resulta no cenário de desenvolvimento, o mais favorável à expansão do negócio, segundo a matriz SWOT apresentada no texto."}, {"question": "Na Unidade 8, qual função de planilha eletrônica testa uma condição lógica e retorna um resultado diferente conforme ela seja verdadeira ou falsa, como no exemplo de classificar a ocupação hoteleira em \"Meta atingida\" ou \"Abaixo da meta\"?", "options": ["Função SOMA.", "Função MÉDIA.", "Função SE.", "Função MAIOR.", "Função MENOR."], "answer": "C", "explanation": "A função SE testa um teste lógico e retorna um valor diferente conforme o resultado seja verdadeiro ou falso — por exemplo, classificando a ocupação hoteleira como \"Meta atingida\" ou \"Abaixo da meta\"."}]}, {"chapter": 5, "title": "Gestão e Organização de Eventos Turísticos e Culturais", "questions": [{"question": "Segundo o capítulo 1, todo evento é constituído por três fases distintas, independentemente de seu tipo, tamanho ou objetivo. Assinale a alternativa que as apresenta corretamente:", "options": ["Planejamento, execução e avaliação.", "Pré-evento, evento (trans-evento) e pós-evento.", "Captação, promoção e patrocínio.", "Convite, credenciamento e cerimonial.", "Diagnóstico, projeto e viabilidade."], "answer": "B", "explanation": "Todo evento passa pelas fases de pré-evento (planejamento), evento/trans-evento (montagem e execução) e pós-evento (desmontagem, acertos e avaliação)."}, {"question": "Na fase de pré-evento, entre as principais atividades descritas no texto estão:", "options": ["Desmontagem de estruturas e devolução de materiais.", "Montagem no local escolhido e atendimento ao público-alvo.", "Definição do projeto, planejamento de atividades, receitas e despesas, e escolha de fornecedores.", "Elaboração de relatórios financeiros e de desempenho.", "Avaliação pós-evento e envio de agradecimentos."], "answer": "C", "explanation": "O pré-evento é a fase de definição do projeto, planejamento de atividades, receitas e despesas, escolha de fornecedores e estabelecimento de controles administrativos e financeiros."}, {"question": "Sobre os modelos de contrato de organização de eventos, aquele em que organizador e cliente atuam como parceiros, com remuneração definida como percentual sobre a despesa ou receita total, é denominado:", "options": ["Remuneração fixa.", "Modelo misto.", "Parceria (ou risco).", "Comissão organizadora.", "Cota de patrocínio."], "answer": "C", "explanation": "No modelo de parceria (ou risco), organizador e cliente atuam como parceiros, com remuneração definida como percentual previamente definido sobre a despesa ou receita total, indicado para eventos considerados seguros."}, {"question": "No mix de marketing aplicado a eventos, o modelo dos 8 Ps proposto por Getz amplia o modelo clássico dos 4 Ps ao incluir, entre outros, os seguintes componentes adicionais:", "options": ["Produto, Preço, Promoção e Ponto.", "Pessoas, Programação, Pacote apresentado e Participações.", "Precedência, Protocolo, Programação e Patrocínio.", "Público, Preço, Palco e Palestrante.", "Planejamento, Projeto, Pré-evento e Pós-evento."], "answer": "B", "explanation": "O modelo dos 8 Ps de Getz amplia os 4 Ps clássicos (Produto, Preço, Promoção, Ponto) incluindo Pessoas, Programação, Pacote apresentado e Participações."}, {"question": "Segundo o texto, ao patrocinar um evento, uma marca estabelece uma relação de troca simbólica com ele. Essa relação é descrita como:", "options": ["A marca \"empresta\" sua imagem ao sucesso do evento e vice-versa.", "A marca assume integralmente a organização do evento.", "O evento deixa de necessitar de outras fontes de receita.", "O patrocinador substitui a comissão organizadora.", "A marca se torna responsável pela segurança do evento."], "answer": "A", "explanation": "Ao patrocinar um evento, a marca \"empresta\" sua imagem ao sucesso do evento e vice-versa, o que explica a disputa por patrocínios e apoios."}, {"question": "De acordo com o capítulo sobre infraestrutura e logística, a logística de eventos se organiza em cinco frentes principais. Assinale a alternativa correta:", "options": ["Cerimonial, protocolo, etiqueta, credenciamento e segurança.", "Suprimentos, transporte, operação, controle de fluxo e rede de informações.", "Produto, preço, promoção e ponto.", "Pré-evento, evento, pós-evento e avaliação.", "Convidados, palestrantes, expositores e participantes."], "answer": "B", "explanation": "A logística de eventos se organiza em cinco frentes: suprimentos, transporte, operação, controle de fluxo e rede de informações."}, {"question": "Segundo os dados apresentados sobre tipos de estrutura mais utilizados para eventos, qual categoria apresenta a maior participação aproximada?", "options": ["Teatro/Auditório.", "Centro de convenções.", "Hotel/Flat.", "Clube/Estádio.", "Pavilhão de exposições."], "answer": "C", "explanation": "Segundo os dados apresentados, Hotel/Flat é o tipo de estrutura com maior participação aproximada (43,7%), à frente de Teatro/Auditório (25,5%)."}, {"question": "O checklist, ferramenta de controle apresentada no capítulo sobre logística, é definido no texto como:", "options": ["A representação gráfica da previsão e realização de um trabalho.", "Uma relação pormenorizada de atitudes, providências, tarefas, materiais e necessidades do evento.", "O documento que credencia convidados VIP.", "O modelo de contrato entre organizador e cliente.", "A declaração quantificada de planos de fluxo de caixa."], "answer": "B", "explanation": "O checklist é definido como uma relação pormenorizada de atitudes, providências, tarefas, materiais e necessidades do evento, permitindo acompanhar responsáveis, prazos e status."}, {"question": "No capítulo sobre cerimonial, protocolo e etiqueta, a condição do que, por importância, deve estar em primeiro lugar, definindo a ordem de tratamento e posicionamento, é denominada:", "options": ["Civilidade.", "Hospitalidade.", "Precedência.", "Credenciamento.", "Temário."], "answer": "C", "explanation": "Precedência é a condição do que, por importância, deve estar em primeiro lugar, definindo a ordem de tratamento e posicionamento no cerimonial."}, {"question": "Segundo o texto, o credenciamento \"VIP\" é reservado a:", "options": ["Funcionários da empresa e da montadora.", "Representantes de governo e imprensa, exclusivamente.", "Autoridades e personalidades importantes para o sucesso do evento.", "Demais visitantes sem vínculo especial com o evento.", "Fornecedores oficiais do evento."], "answer": "C", "explanation": "O credenciamento VIP é reservado a autoridades e personalidades importantes para o sucesso do evento, distinto do credenciamento operacional (funcionários) ou de convidados oficiais (representantes de governo e imprensa)."}, {"question": "De acordo com o capítulo sobre festivais culturais, um dos pontos de atenção centrais na gestão de festivais é:", "options": ["Priorizar exclusivamente o lucro, independentemente dos costumes da comunidade sediante.", "Adotar um limite sustentável de visitantes e observar as necessidades e costumes da comunidade que sedia o evento.", "Padronizar a gastronomia e o artesanato local para facilitar a venda a turistas.", "Eliminar a participação da comunidade local na organização do festival.", "Concentrar toda a divulgação exclusivamente em turistas internacionais."], "answer": "B", "explanation": "O texto destaca como ponto de atenção adotar um limite sustentável de visitantes e observar as necessidades, exigências e costumes da comunidade que sedia o festival, evitando gestão baseada exclusivamente no lucro."}, {"question": "Segundo o capítulo sobre turismo de eventos, uma das principais vantagens do turismo de eventos em relação ao turismo de lazer convencional é:", "options": ["Ser mais dependente da sazonalidade climática e das férias escolares.", "Gerar menor impacto econômico local, pois concentra-se apenas em grandes cidades.", "Ser menos dependente de fatores sazonais, contribuindo para o uso múltiplo do espaço turístico ao longo do ano.", "Eliminar completamente a necessidade de infraestrutura hoteleira.", "Reduzir o gasto médio diário do turista em comparação ao turista de lazer."], "answer": "C", "explanation": "O turismo de eventos se destaca por ser menos dependente de fatores sazonais, contribuindo para o uso múltiplo do espaço turístico e atraindo demanda mesmo fora da alta estação."}, {"question": "Na tabela de impactos do turismo de eventos apresentada no capítulo 6, um impacto sociocultural negativo mencionado é:", "options": ["Aumento da tolerância e do orgulho local.", "Intercâmbio cultural e partilha de valores.", "Sobrecarga populacional, segregação social e perda de identidade local.", "Aumento de postos de trabalho e de renda.", "Melhoria de infraestruturas urbanas."], "answer": "C", "explanation": "Sobrecarga populacional, segregação social, perda de identidade local, congestionamento e problemas de segurança pública são os impactos socioculturais negativos citados na tabela do capítulo 6."}, {"question": "Segundo o capítulo final, sobre segurança e gestão operacional de eventos, a avaliação pós-evento deve envolver:", "options": ["Exclusivamente a comissão organizadora, sem participação de terceiros.", "Apenas o patrocinador principal do evento.", "Diferentes agentes: clientes, participantes, expositores, convidados, fornecedores e patrocinadores.", "Somente os órgãos públicos responsáveis pela fiscalização.", "Unicamente o mestre de cerimônias."], "answer": "C", "explanation": "A avaliação pós-evento deve envolver diferentes agentes — clientes, participantes, expositores, convidados, fornecedores e patrocinadores — para produzir uma leitura completa do desempenho do evento."}, {"question": "De acordo com o texto, a gestão operacional responsável de um evento não se limita a garantir que \"nada dê errado\" no dia do evento. Ela também deve:", "options": ["Ignorar os impactos sociais e ambientais gerados pelo evento.", "Identificar e gerir os impactos sociais e ambientais gerados, respeitando a fiscalização das autoridades e ouvindo as populações atingidas.", "Concentrar-se exclusivamente na segurança física dos convidados VIP.", "Delegar toda a responsabilidade de avaliação ao patrocinador.", "Eliminar a necessidade de planejamento estratégico."], "answer": "B", "explanation": "A gestão operacional responsável deve identificar e gerir os impactos sociais e ambientais gerados pelo evento, respeitando a fiscalização das autoridades competentes e ouvindo as populações diretamente atingidas."}]}, {"chapter": 6, "title": "Geografia do Turismo", "questions": [{"question": "Segundo o texto, o reconhecimento institucional da interface entre Geografia e Turismo se fortaleceu em 1972, com a criação de um Grupo de Trabalho específico dentro de qual organização?", "options": ["Organização Mundial do Turismo (OMT).", "União Geográfica Internacional.", "Associação de Geógrafos Brasileiros (AGB).", "Embratur.", "Unesco."], "answer": "B", "explanation": "O reconhecimento institucional se fortaleceu em 1972, com a criação de um Grupo de Trabalho específico dentro da União Geográfica Internacional, conforme aponta Castro (2006)."}, {"question": "O texto aponta múltiplos fatores para explicar o interesse tardio dos geógrafos brasileiros pelo tema do turismo, iniciado apenas na década de 1970. Assinale a alternativa que apresenta corretamente um desses fatores:", "options": ["A ausência completa de turistas no Brasil até a década de 1970.", "A histórica ineficácia das políticas públicas de turismo no país e a preferência por temas de militância política.", "A proibição legal de estudos sobre turismo nas universidades brasileiras.", "A inexistência de cursos de Geografia no Brasil antes de 1970.", "A total ausência de atrativos naturais no território brasileiro."], "answer": "B", "explanation": "O texto aponta a histórica ineficácia das políticas públicas de turismo, a preferência por temas de militância política (via AGB) e certo preconceito acadêmico como fatores do interesse tardio dos geógrafos brasileiros."}, {"question": "Na Unidade 2, cinco conceitos centrais da Geografia permitem interpretar o fenômeno turístico. Assinale a alternativa que os apresenta corretamente:", "options": ["Espaço, território, região, lugar e paisagem.", "Forma, função, estrutura e processo.", "Turistificação, zoneamento, cartografia e regionalização.", "Hardware, software, rede e banco de dados.", "Oferta, demanda, mercado e sistema."], "answer": "A", "explanation": "Os cinco conceitos centrais da Geografia aplicados ao turismo são: espaço, território, região, lugar e paisagem."}, {"question": "Segundo Pires (2001), citado no texto, a paisagem pode ser compreendida em três dimensões complementares. Assinale a alternativa correta:", "options": ["Estética/visual, cultural e ecológica.", "Física, social e econômica.", "Nacional, regional e municipal.", "Espacial, temporal e simbólica.", "Natural, artificial e virtual."], "answer": "A", "explanation": "Segundo Pires (2001), a paisagem possui três dimensões complementares: estética/visual, cultural e ecológica."}, {"question": "De acordo com Boullón (2002), citado na Unidade 3, o espaço turístico é consequência de:", "options": ["Exclusivamente da promoção digital de um destino.", "Da presença e distribuição territorial dos atrativos turísticos, somados ao empreendimento e à infraestrutura turística.", "Apenas da legislação de zoneamento urbano.", "Da opinião de agências de viagens sobre determinado destino.", "Exclusivamente do fluxo de turistas internacionais."], "answer": "B", "explanation": "Boullón (2002) define o espaço turístico como consequência da presença e distribuição territorial dos atrativos turísticos, somados ao empreendimento e à infraestrutura turística."}, {"question": "Milton Santos (1998) propõe compreender o espaço a partir de quatro categorias analíticas interligadas. Assinale a alternativa que as apresenta corretamente:", "options": ["Forma, função, estrutura e processo.", "Espaço, território, região e lugar.", "Nacional, regional, municipal e local.", "Turistas, mercado e promotores territoriais.", "Homens, firmas e instituições."], "answer": "A", "explanation": "Milton Santos (1998) propõe as categorias forma, função, estrutura e processo para compreender o espaço geográfico, incluindo o espaço turístico."}, {"question": "Segundo Milton Santos (1985), um dos cinco elementos que constituem qualquer espaço geográfico — e que pode ser transposto ao contexto turístico — corresponde à superestrutura que produz normas, ordens e legitimações, como a OMT e a Embratur. Esse elemento é denominado:", "options": ["Os homens.", "As firmas.", "As instituições.", "As infraestruturas.", "O meio ecológico."], "answer": "C", "explanation": "As instituições formam a superestrutura que produz normas, ordens e legitimações, incluindo organismos como a OMT e, no Brasil, a Embratur."}, {"question": "O conceito de turistificação, apresentado na Unidade 3, refere-se a:", "options": ["A criação de mapas turísticos digitais.", "O processo de mudanças no espaço geográfico que visa adequá-lo a uma função turística.", "A divisão do espaço em regiões com critério comum.", "A representação gráfica de rotas e trajetos turísticos.", "A fiscalização de órgãos públicos sobre agências de viagens."], "answer": "B", "explanation": "Turistificação é o processo de mudanças no espaço geográfico que visa adequá-lo a uma função turística, envolvendo transformações sociais, culturais, econômicas e ambientais."}, {"question": "Segundo Knafou (1996), citado no texto, três tipos de agentes externos atuam na turistificação de um território. Assinale a alternativa correta:", "options": ["Turistas, mercados e promotores territoriais.", "Governo, iniciativa privada e sociedade civil.", "Hóspedes, funcionários e fornecedores.", "Emissores, receptores e intermediários.", "Geógrafos, urbanistas e arquitetos."], "answer": "A", "explanation": "Knafou (1996) identifica turistas, mercados e promotores territoriais como os três tipos de agentes externos que atuam na turistificação de um território."}, {"question": "Na Unidade 4, sobre cartografia turística, os mapas que indicam trajetos, rotas e sequências recomendadas de visitação são denominados:", "options": ["Mapas de localização.", "Mapas de roteiros.", "Mapas temáticos.", "Plantas e croquis de detalhe.", "Mapas de sinalização."], "answer": "B", "explanation": "Os mapas de roteiros indicam trajetos, rotas e sequências recomendadas de visitação, diferentes dos mapas de localização (situam o destino em escala regional/nacional) e dos temáticos (recortes específicos)."}, {"question": "Entre os princípios técnicos da sinalização turística apresentados na Unidade 4, aquele que garante o uso de símbolos e cores reconhecíveis em qualquer destino é denominado:", "options": ["Legalidade.", "Padronização.", "Suficiência.", "Continuidade e coerência.", "Manutenção e conservação."], "answer": "B", "explanation": "A padronização garante o uso de símbolos e cores reconhecíveis em qualquer destino, um dos princípios técnicos centrais da sinalização turística."}, {"question": "O conceito de \"deslocamento virtual\", apresentado na Unidade 4 e retomado na Unidade 6, refere-se a:", "options": ["A viagem física do turista até o destino escolhido.", "A pesquisa e exploração de um destino turístico por meios digitais antes do deslocamento físico do turista.", "O deslocamento de um turista entre diferentes regiões do mesmo país.", "A migração de residentes para regiões turísticas.", "O uso exclusivo de mapas impressos para orientação turística."], "answer": "B", "explanation": "O deslocamento virtual refere-se à pesquisa e exploração de um destino por meios digitais (mapas, sites, redes sociais) antes do deslocamento físico do turista."}, {"question": "Na Unidade 5, sobre regionalização do turismo, a região Norte do Brasil é associada, principalmente, a quais segmentos turísticos predominantes?", "options": ["Turismo de sol e praia e turismo religioso.", "Ecoturismo, turismo de aventura, turismo fluvial e cultural.", "Turismo de negócios e eventos.", "Turismo cultural e étnico, turismo de inverno.", "Ecoturismo, turismo de observação de fauna e turismo rural."], "answer": "B", "explanation": "A região Norte, marcada pela bacia amazônica e grande rede hidrográfica, está associada predominantemente ao ecoturismo, turismo de aventura, turismo fluvial e cultural."}, {"question": "Segundo a Unidade 7, o zoneamento é um instrumento de planejamento territorial que busca, entre outros objetivos:", "options": ["Eliminar toda infraestrutura hoteleira de um destino.", "Separar áreas de forte visitação daquelas destinadas à conservação ambiental mais estrita.", "Concentrar toda a atividade turística em uma única zona, sem distinção de uso.", "Substituir o Plano Nacional de Turismo.", "Impedir a participação de agentes privados no planejamento territorial."], "answer": "B", "explanation": "O zoneamento busca, entre outros objetivos, separar áreas de forte visitação daquelas destinadas à conservação ambiental mais estrita, além de equilibrar infraestrutura para visitantes e residentes."}, {"question": "De acordo com a síntese da Unidade 7, o planejamento territorial do turismo busca conciliar três dimensões que atravessam toda a apostila de Geografia do Turismo. Assinale a alternativa correta:", "options": ["Cartografia, sinalização e zoneamento.", "O espaço como suporte físico da atividade, a representação/orientação desse espaço e a organização político-administrativa que distribui benefícios e regula usos.", "Turistas, mercados e promotores territoriais.", "Nacional, regional e municipal.", "Forma, função e estrutura."], "answer": "B", "explanation": "A síntese da Unidade 7 conciliar três dimensões: o espaço como suporte físico (Unidades 1 a 3), a representação e orientação desse espaço (Unidade 4), e a organização político-administrativa que distribui benefícios e regula usos (Unidades 5 e 6)."}]}, {"chapter": 7, "title": "Turismo Sustentável", "questions": [{"question": "O Relatório Brundtland (1983-1987), citado no capítulo 1, consagrou a definição mais difundida de desenvolvimento sustentável. Assinale a alternativa que a expressa corretamente:", "options": ["Aquele que maximiza o lucro do setor privado, independentemente do impacto ambiental.", "Aquele que atende às necessidades do presente sem comprometer a capacidade das gerações futuras de atender às suas próprias necessidades.", "Aquele que elimina completamente o uso de recursos naturais na atividade econômica.", "Aquele que prioriza exclusivamente o crescimento do PIB nacional.", "Aquele que restringe o turismo a áreas urbanas, preservando o meio rural."], "answer": "B", "explanation": "O Relatório Brundtland consagrou a definição de desenvolvimento sustentável como aquele que atende às necessidades do presente sem comprometer a capacidade das gerações futuras de atender às suas próprias necessidades."}, {"question": "Em 1988, a Organização Mundial do Turismo (OMT) adotou a definição do Relatório Brundtland, reconhecendo o turismo como instrumento de:", "options": ["Aproximação entre culturas e promoção da paz.", "Maximização exclusiva de divisas internacionais.", "Substituição da indústria de base pelos serviços.", "Redução da mobilidade humana entre países.", "Padronização cultural global."], "answer": "A", "explanation": "Em 1988, a OMT adotou a definição do Relatório Brundtland, reconhecendo o turismo como instrumento de aproximação entre culturas e, por consequência, de promoção da paz."}, {"question": "No Brasil, a norma técnica de referência para a gestão da sustentabilidade em meios de hospedagem, elaborada pela ABNT, é conhecida pela sigla:", "options": ["ISO 14001.", "NBR 15401.", "ISO 9001.", "NBR 16001.", "PPP."], "answer": "B", "explanation": "A NBR 15401, da ABNT, é o Sistema de Gestão da Sustentabilidade para Meios de Hospedagem, referência técnica no Brasil, apoiada nos pilares da ISO 9001, ISO 14001 e NBR 16001."}, {"question": "Segundo o capítulo 2, iniciativas como o Movimento Slow Food e o Instituto Maniva têm como princípio central:", "options": ["A padronização internacional dos cardápios de restaurantes.", "O encurtamento da cadeia produtiva, aproximando diretamente o agricultor familiar do chef de cozinha e do consumidor final.", "A substituição integral de produtos regionais por importados.", "A eliminação da agricultura familiar em favor do agronegócio.", "A concentração da produção agrícola em grandes centros urbanos."], "answer": "B", "explanation": "O Slow Food e o Instituto Maniva têm como princípio central o encurtamento da cadeia produtiva, aproximando o agricultor familiar do chef e do consumidor final, valorizando produtos orgânicos e regionais."}, {"question": "A pegada ecológica, conceito apresentado no capítulo 4, é definida como:", "options": ["O selo que certifica hotéis sustentáveis no Brasil.", "O indicador que estima a quantidade de terra e água necessária para sustentar o consumo de recursos e absorver os resíduos gerados por uma população ou atividade.", "A área georreferenciada de uma unidade de conservação.", "O percentual de turistas internacionais em um destino.", "O indicador de satisfação do hóspede em pesquisas de qualidade."], "answer": "B", "explanation": "A pegada ecológica estima a quantidade de terra e água necessária para sustentar o consumo de recursos e absorver os resíduos gerados por uma população ou atividade, incluindo o turismo."}, {"question": "Segundo o capítulo 4, o processo ordinário de licenciamento ambiental no Brasil prevê três etapas. Assinale a alternativa que as apresenta corretamente, na ordem correta:", "options": ["Licença de Operação, Licença de Instalação e Licença Prévia.", "Licença Prévia, Licença de Instalação e Licença de Operação.", "Licença de Instalação, Licença Prévia e Licença de Operação.", "Licença Ambiental Única, sem etapas intermediárias.", "Licença de Operação e Licença Prévia, apenas."], "answer": "B", "explanation": "O processo ordinário de licenciamento ambiental prevê Licença Prévia (aprova localização e viabilidade), Licença de Instalação (autoriza início da obra) e Licença de Operação (permite o funcionamento efetivo)."}, {"question": "De acordo com o capítulo 5, as unidades de conservação (parques nacionais, estaduais e monumentos naturais) ocupam aproximadamente qual extensão do território brasileiro?", "options": ["5%.", "15%.", "30%.", "50%.", "70%."], "answer": "B", "explanation": "As unidades de conservação ocupam cerca de 15% do território brasileiro, extensão comparável à área da Alemanha."}, {"question": "Segundo o capítulo 5, no modelo de gestão de áreas protegidas conhecido como Parceria Público-Privada (PPP) para conservação, o parceiro privado é remunerado, sobretudo, por:", "options": ["Uma taxa fixa mensal, independentemente do desempenho.", "Indicadores de desempenho de conservação e de qualidade da experiência do visitante.", "Apenas pela exploração comercial da área, sem qualquer indicador de conservação.", "Doações voluntárias de visitantes.", "Recursos exclusivos do Fundo de Amparo ao Trabalhador (FAT)."], "answer": "B", "explanation": "Na PPP para conservação, o poder público remunera o parceiro privado por indicadores de desempenho de conservação e de qualidade da experiência do visitante, e não apenas pela exploração comercial."}, {"question": "O estudo de caso \"Rota Lund\", apresentado no capítulo 5 e retomado no capítulo 8, é descrito no texto como:", "options": ["O primeiro geoparque certificado pela Unesco no Brasil.", "O primeiro piloto de PPP de conservação e desenvolvimento do país, reunindo um parque estadual e dois monumentos naturais.", "Um programa de neutralização de carbono em eventos.", "Uma norma técnica de hotelaria sustentável.", "Um programa de turismo de aventura acessível em São Paulo."], "answer": "B", "explanation": "A Rota Lund (MG) é descrita como o primeiro piloto de PPP de conservação e desenvolvimento do país, reunindo um parque estadual e dois monumentos naturais em um único contrato."}, {"question": "Segundo o capítulo 6, sobre planejamento de ações de ecoturismo, um erro comum apontado no texto ao planejar um destino é:", "options": ["Selecionar nichos prioritários com base em infraestrutura e qualidade.", "Capacitar guias e condutores em segurança.", "Tentar oferecer \"um pouco de tudo\" sem qualidade em nenhuma frente.", "Adaptar equipamentos para pessoas com deficiência.", "Monitorar indicadores de ocupação e satisfação."], "answer": "C", "explanation": "O texto aponta como erro comum tentar oferecer \"um pouco de tudo\" sem qualidade em nenhuma frente, em vez de selecionar nichos prioritários com infraestrutura e qualidade."}, {"question": "O estudo de caso do município de Socorro (SP), apresentado no capítulo 6, destaca-se como exemplo de:", "options": ["Certificação de geoparque pela Unesco.", "Destino de turismo de aventura estruturado com foco em acessibilidade.", "Primeira PPP de conservação do país.", "Hotel em ecodesign certificado pela ISO 14001.", "Programa de neutralização de carbono em eventos."], "answer": "B", "explanation": "Socorro (SP) é apresentado como destino de turismo de aventura acessível, com caminhos estruturados e equipamentos adaptados certificados pelo Inmetro e pela ABNT."}, {"question": "Segundo o capítulo 7, a interpretação ambiental é definida como:", "options": ["O conjunto de normas de licenciamento ambiental.", "O conjunto de estratégias de comunicação que traduzem o significado de um ambiente natural ou cultural para o visitante.", "O indicador que mede a pegada ecológica de um destino.", "A certificação internacional de geoparques.", "O modelo de financiamento do BNDES para hotéis sustentáveis."], "answer": "B", "explanation": "Interpretação ambiental é o conjunto de estratégias de comunicação que traduzem o significado de um ambiente natural ou cultural para o visitante, transformando a visita em experiência de aprendizado."}, {"question": "Geodiversidade, conceito apresentado no capítulo 8, refere-se a:", "options": ["A diversidade de espécies da fauna e flora de uma região.", "A variedade de ambientes geológicos, geomorfológicos e de solos de uma região.", "A diversidade cultural de comunidades tradicionais.", "O número de unidades de conservação de um país.", "A diversidade de modais de transporte turístico."], "answer": "B", "explanation": "Geodiversidade é a variedade de ambientes geológicos, geomorfológicos e de solos de uma região — rochas, minerais, fósseis, relevo e processos naturais."}, {"question": "Segundo o capítulo 9, a compra direta de artesanato regional pelo turista, diretamente do artesão, tem como principal efeito:", "options": ["Encarecer o produto sem benefício para a comunidade.", "Fazer com que o valor permaneça na comunidade, em vez de se dispersar em uma cadeia de distribuição.", "Reduzir a qualidade do artesanato produzido.", "Eliminar a necessidade de certificações de indicação geográfica.", "Substituir a economia criativa local por produtos importados."], "answer": "B", "explanation": "Quando o turista compra artesanato diretamente do artesão, o valor permanece na comunidade, em vez de se dispersar em uma cadeia de distribuição, fortalecendo a economia local."}, {"question": "O termo \"greenwashing\" (falso verde), citado no capítulo 3, é definido no glossário final da apostila como:", "options": ["A certificação oficial ISO 14001 para hotéis.", "A prática de divulgar uma imagem sustentável sem lastro em ações efetivas de gestão ambiental.", "O processo de neutralização de carbono por meio de plantio de árvores.", "O selo verde concedido pelo Guia Quatro Rodas.", "A reciclagem de resíduos sólidos em eventos."], "answer": "B", "explanation": "Greenwashing (\"falso verde\") é a prática de divulgar uma imagem sustentável sem lastro em ações efetivas de gestão ambiental — risco que os selos de sustentabilidade buscam justamente reduzir."}]}, {"chapter": 8, "title": "Empreendedorismo Criativo (Economia Criativa)", "questions": [{"question": "Segundo o capítulo 1, o termo \"indústrias criativas\" surgiu, no início da década de 1990, em qual país?", "options": ["Inglaterra.", "Estados Unidos.", "Austrália.", "Brasil.", "Rússia."], "answer": "C", "explanation": "O termo \"indústrias criativas\" surgiu na Austrália, no início da década de 1990, associado a um modelo de desenvolvimento baseado em conhecimento, talento, cultura e tecnologia."}, {"question": "O primeiro Fórum Internacional das Indústrias Criativas, realizado em São Petersburgo em 2002, definiu as indústrias criativas como aquelas que:", "options": ["Dependem exclusivamente de grandes investimentos em pesquisa e desenvolvimento.", "Têm origem na criatividade individual, em habilidades e talentos com potencial de geração de riqueza e empregos, por meio da propriedade intelectual.", "Se restringem ao setor de mídia impressa e audiovisual.", "Excluem o artesanato e as expressões culturais tradicionais.", "Dependem exclusivamente de financiamento público."], "answer": "B", "explanation": "O Fórum de São Petersburgo (2002) definiu as indústrias criativas como aquelas originadas na criatividade individual, com potencial de geração de riqueza e empregos por meio da exploração da propriedade intelectual."}, {"question": "A classificação da UNCTAD organiza as indústrias criativas em quatro grandes famílias. Assinale a alternativa que as apresenta corretamente:", "options": ["Patrimônio Cultural, Artes, Mídia e Criações Funcionais.", "Turismo, Cultura, Lazer e Eventos.", "Talento, Tecnologia e Tolerância.", "Criatividade, Inovação e Design.", "Criação, Formação e Distribuição."], "answer": "A", "explanation": "A classificação da UNCTAD organiza as indústrias criativas em Patrimônio Cultural, Artes, Mídia e Criações Funcionais."}, {"question": "Segundo o capítulo 1, três conceitos aparecem repetidamente na cadeia da economia criativa. Assinale a alternativa que os define corretamente:", "options": ["Criatividade é a exploração bem-sucedida de ideias; inovação é a geração de novas ideias.", "Criatividade é a geração de novas ideias; inovação é a exploração bem-sucedida dessas ideias, transformando-as em produtos, serviços ou negócios; design é o elo entre as duas.", "Design é sinônimo exato de inovação, sem diferença conceitual.", "Criatividade, inovação e design são sinônimos na economia criativa.", "Apenas o design gera valor econômico; criatividade e inovação são irrelevantes ao mercado."], "answer": "B", "explanation": "Criatividade é a geração de novas ideias; inovação é a exploração bem-sucedida dessas ideias, traduzidas em produtos, serviços ou negócios; design é o elo entre criatividade e inovação."}, {"question": "Segundo o capítulo 2, no Brasil, boa parte da promoção cultural se viabiliza por meio de leis de incentivo fiscal. Assinale a alternativa que cita corretamente um exemplo mencionado no texto:", "options": ["Lei Geral do Turismo.", "Lei Rouanet.", "Lei Complementar nº 140/2011.", "NBR 15401.", "Lei de Diretrizes e Bases da Educação."], "answer": "B", "explanation": "A Lei Rouanet, no âmbito federal, é citada como exemplo de lei de incentivo fiscal que viabiliza a promoção cultural no Brasil."}, {"question": "O estudo de caso da Threadless, apresentado no capítulo 2, ilustra um modelo de negócio baseado em:", "options": ["Financiamento exclusivo por leis de incentivo fiscal estatais.", "Economia colaborativa, em que uma rede de membros submete estampas, vota nas favoritas e os autores selecionados são remunerados.", "Produção em larga escala e padronização de produtos têxteis.", "Exclusividade de distribuição por meio de agências de viagens.", "Financiamento por meio de Parcerias Público-Privadas de conservação."], "answer": "B", "explanation": "A Threadless ilustra um modelo de economia colaborativa: convida uma rede de membros a submeter estampas, vota nas favoritas e remunera os autores selecionados."}, {"question": "Segundo o capítulo 3, um dos riscos a evitar na valorização de identidades locais é:", "options": ["A capacitação de produtores e artesãos em gestão e precificação.", "A criação de selos de origem e indicação geográfica.", "A folclorização vazia — usar símbolos locais sem envolver ou remunerar a comunidade.", "A curadoria participativa das comunidades locais.", "O registro de saberes tradicionais."], "answer": "C", "explanation": "A folclorização vazia — usar símbolos locais sem envolver ou remunerar a comunidade — é apontada como um dos riscos a evitar na valorização de identidades locais."}, {"question": "O pesquisador Richard Florida, citado no capítulo 4, propôs que o desenvolvimento econômico baseado em criatividade depende de três fatores territoriais combinados, conhecidos como os \"três T\". Assinale a alternativa correta:", "options": ["Turismo, Tecnologia e Território.", "Talento, Tecnologia e Tolerância.", "Trabalho, Talento e Turismo.", "Território, Tradição e Turismo.", "Tecnologia, Território e Trabalho."], "answer": "B", "explanation": "Os \"três T\" de Richard Florida são Talento, Tecnologia e Tolerância, fatores territoriais combinados que sustentam o desenvolvimento baseado em criatividade."}, {"question": "Segundo o Índice Global da Classe Criativa citado no capítulo 4, no ranking entre 45 países utilizado por Richard Florida, o Brasil aparecia:", "options": ["Entre os cinco primeiros colocados.", "Na liderança absoluta do ranking.", "Próximo às últimas posições.", "Empatado com a Suécia na primeira posição.", "Fora do ranking, por ausência de dados."], "answer": "C", "explanation": "No ranking entre 45 países usado por Florida, o Brasil aparecia próximo às últimas posições, sinal de que ainda há caminho a percorrer para transformar potencial cultural em desenvolvimento territorial efetivo."}, {"question": "O Instituto da Economia Criativa, criado na Inglaterra em dezembro de 2005 e citado no capítulo 5, reforça que a inovação:", "options": ["Se restringe exclusivamente a produtos e tecnologias.", "Não se restringe a produtos, serviços e tecnologias, envolvendo também modelos de negócios, gestão, processos, educação, pesquisa e desenvolvimento.", "É sinônimo de investimento pesado em pesquisa e desenvolvimento.", "Exclui completamente o setor cultural.", "Depende exclusivamente de grandes corporações multinacionais."], "answer": "B", "explanation": "O Instituto da Economia Criativa reforça que a inovação não se restringe a produtos, serviços e tecnologias, envolvendo também modelos de negócios, gestão, processos, educação, pesquisa e desenvolvimento."}, {"question": "Segundo os dados de 2010 citados no capítulo 6 (IBGE, RAIS, FIRJAN e UNCTAD), a renda média no núcleo dos setores criativos brasileiros era, em relação à média nacional dos trabalhadores formais:", "options": ["44% inferior.", "Igual à média nacional.", "44% superior.", "8,54% superior.", "Não mensurada pelos órgãos oficiais."], "answer": "C", "explanation": "A renda média no núcleo dos setores criativos era de R$ 2.293,64 em 2010, 44% superior à média nacional dos trabalhadores formais."}, {"question": "Ainda segundo os dados do capítulo 6, para cada emprego gerado no núcleo dos setores criativos brasileiros, estima-se um efeito multiplicador de aproximadamente:", "options": ["Nenhum emprego adicional.", "Mais um emprego adicional.", "Mais quatro empregos em atividades relacionadas ao longo da cadeia produtiva.", "Mais dez empregos.", "Redução de empregos em outros setores."], "answer": "C", "explanation": "Estima-se um efeito multiplicador de mais quatro empregos em atividades relacionadas ao longo da cadeia produtiva para cada emprego gerado no núcleo dos setores criativos."}, {"question": "Segundo o capítulo 6, sobre exportações brasileiras de 2008, a participação do Brasil nas exportações mundiais de bens criativos e de serviços criativos era, respectivamente:", "options": ["30% e 34,2%.", "0,30% e 3,42%.", "3,42% e 0,30%.", "44% e 8,54%.", "100% e 50%."], "answer": "B", "explanation": "Em 2008, o Brasil participava com 0,30% das exportações mundiais de bens criativos e 3,42% das exportações mundiais de serviços criativos."}, {"question": "No capítulo 7, sobre fortalecimento das cadeias produtivas do turismo e da cultura, são citados cinco elos que precisam funcionar de forma articulada. Assinale a alternativa que apresenta corretamente esses elos:", "options": ["Criação e produção; formação e capacitação; infraestrutura e serviços de apoio; distribuição e comercialização; promoção e reputação.", "Patrimônio Cultural, Artes, Mídia e Criações Funcionais.", "Talento, Tecnologia, Tolerância e Turismo.", "Criatividade, Inovação, Design e Território.", "Difusão, Formação de público e Democratização do acesso."], "answer": "A", "explanation": "Os cinco elos da cadeia produtiva cultural e turística são: criação e produção; formação e capacitação; infraestrutura e serviços de apoio; distribuição e comercialização; promoção e reputação."}, {"question": "Um Arranjo Produtivo Local (APL) cultural e turístico, conforme definido no glossário do capítulo 8, é:", "options": ["Um contrato de Parceria Público-Privada entre governo e setor privado.", "Uma rede de cooperação entre empreendedores de uma mesma vocação produtiva em um território, compartilhando infraestrutura e estratégias de comercialização.", "Uma lei de incentivo fiscal federal para projetos culturais.", "Um índice que mede a criatividade de diferentes países.", "Um selo de certificação de sustentabilidade para meios de hospedagem."], "answer": "B", "explanation": "Um Arranjo Produtivo Local (APL) é uma rede de cooperação entre empreendedores de uma mesma vocação produtiva em um território, compartilhando infraestrutura, capacitação e estratégias de comercialização."}]}, {"chapter": 9, "title": "Ética, Legislação e Gestão Aplicadas ao Turismo", "questions": [{"question": "Segundo a Unidade 1, qual é a distinção apresentada entre Ética e Moral?", "options": ["Ética e Moral são sinônimos perfeitos, sem qualquer distinção conceitual.", "A Ética é a ciência que investiga as ideias morais filosoficamente justificadas; a Moral cultiva ideias sobre certo e errado sem justificativa filosófica explícita, apoiando-se em costumes.", "A Moral é uma ciência; a Ética é apenas um conjunto de costumes sem fundamentação.", "A Ética se aplica apenas ao Direito; a Moral se aplica apenas à religião.", "A Moral é sempre superior hierarquicamente à Ética nas organizações."], "answer": "B", "explanation": "A Ética é a ciência que investiga filosoficamente as ideias morais; a Moral cultiva ideias sobre certo e errado sem justificativa filosófica explícita, apoiando-se em hábitos e costumes."}, {"question": "O Código Mundial de Ética do Turismo foi aprovado pela OMT em 1999 e estabelece dez eixos de princípios. Um desses eixos trata do combate rigoroso à exploração humana, especialmente sexual e infantil. A qual princípio esse conteúdo corresponde?", "options": ["Princípio 1 — Contribuição do turismo para a compreensão e o respeito mútuo.", "Princípio 2 — Instrumento de desenvolvimento individual e coletivo.", "Princípio 7 — Direito ao turismo.", "Princípio 9 — Direitos dos trabalhadores e empresários da indústria turística.", "Princípio 10 — Aplicação dos princípios do Código."], "answer": "B", "explanation": "O Princípio 2 (Instrumento de desenvolvimento individual e coletivo) trata da autoeducação, igualdade de gênero, direitos humanos e do combate rigoroso à exploração humana, especialmente sexual e infantil."}, {"question": "Segundo a Unidade 2, o Decreto-Lei nº 55/1966 trouxe, em seu artigo 1º, a primeira conceituação legal de política nacional de turismo no Brasil, tendo vigorado até:", "options": ["O final da Segunda Guerra Mundial.", "O início do governo Collor.", "A promulgação da Constituição de 1988.", "A criação do Ministério do Turismo em 2003.", "A publicação da Lei Geral do Turismo em 2008."], "answer": "B", "explanation": "O Decreto-Lei nº 55/1966 vigorou até o início do governo Collor, quando foi revogado pela Lei nº 8.181/1991."}, {"question": "A Lei nº 11.771/2008 (Lei Geral do Turismo) estabelece, em seu artigo 22, que os prestadores de serviços turísticos estão obrigados ao cadastro no Ministério do Turismo. Segundo o texto, qual é a validade desse cadastro e qual serviço está expressamente excluído dessa exigência?", "options": ["Validade de um ano; hospedagem está excluída.", "Validade de dois anos; serviços de transporte aéreo estão excluídos.", "Validade de cinco anos; agências de turismo estão excluídas.", "Validade indeterminada; nenhum serviço está excluído.", "Validade de quatro anos; eventos estão excluídos."], "answer": "B", "explanation": "O cadastro tem validade de dois anos, e os serviços de transporte aéreo estão expressamente excluídos dessa exigência de cadastro obrigatório."}, {"question": "Segundo a Unidade 3, o Decreto-Lei nº 25/1937 organiza a proteção do patrimônio histórico e artístico nacional e instituiu qual instrumento, base da atuação do IPHAN?", "options": ["O licenciamento ambiental.", "O tombamento.", "O Sistema Nacional de Unidades de Conservação (SNUC).", "A capacidade de carga turística.", "O Código Florestal."], "answer": "B", "explanation": "O Decreto-Lei nº 25/1937 instituiu o tombamento, instrumento base da atuação do IPHAN na proteção do patrimônio histórico e artístico nacional."}, {"question": "A Lei nº 9.985/2000, citada na Unidade 3, institui o Sistema Nacional de Unidades de Conservação (SNUC), disciplinando:", "options": ["O tombamento de bens móveis e imóveis.", "A visitação pública e o uso turístico em parques nacionais, reservas e demais categorias de unidades de conservação.", "O registro de bens culturais de natureza imaterial.", "A proteção de dados pessoais de hóspedes.", "O cadastro de prestadores de serviços turísticos."], "answer": "B", "explanation": "A Lei nº 9.985/2000 (SNUC) disciplina a visitação pública e o uso turístico em parques nacionais, reservas e demais categorias de unidades de conservação."}, {"question": "Segundo a Unidade 4, a teoria da administração tradicionalmente destaca dois critérios de desempenho organizacional — eficiência e eficácia —, mas o texto argumenta que é preciso incorporar um terceiro critério para uma gestão socialmente responsável. Esse critério é:", "options": ["A rentabilidade.", "A efetividade — a dimensão sócio-político-estratégica que considera as consequências reais das decisões sobre a sociedade.", "A produtividade exclusivamente financeira.", "A padronização de processos.", "A maximização utilitarista da felicidade."], "answer": "B", "explanation": "O texto argumenta que é preciso incorporar a efetividade — a dimensão sócio-político-estratégica que considera as consequências reais das decisões sobre a sociedade — além de eficiência e eficácia."}, {"question": "O conceito de \"empresa-cidadã\", apresentado na Unidade 4, resulta da síntese de diversos elementos que uma organização racional, ética e pluralista deve compreender e aceitar simultaneamente. Assinale a alternativa que NÃO corresponde a um desses elementos:", "options": ["O pragmatismo dos objetivos econômicos.", "A realidade das demandas da sociedade e suas obrigações para com ela.", "As limitações do meio ambiente.", "O controle legal e ético das práticas gerenciais.", "A maximização do lucro a qualquer custo, sem qualquer controle legal ou ético."], "answer": "E", "explanation": "A maximização do lucro a qualquer custo, sem controle legal ou ético, é o oposto do conceito de empresa-cidadã, que pressupõe justamente controle legal e ético das práticas gerenciais combinado ao pragmatismo econômico responsável."}, {"question": "Segundo a Unidade 5, a governança organizacional envolve princípios como transparência, equidade, prestação de contas e responsabilidade corporativa. No Brasil, o cadastro obrigatório de prestadores de serviços turísticos no Ministério do Turismo (Lei nº 11.771/2008, art. 22) é apresentado no texto como:", "options": ["Um mecanismo de governança setorial, condicionando a atuação legal da empresa à sua identificação, regularidade e sujeição à fiscalização pública.", "Uma prática exclusivamente voluntária, sem qualquer efeito legal.", "Um instrumento de proteção ambiental, sem relação com governança.", "Um mecanismo de certificação internacional de sustentabilidade.", "Uma exigência aplicável apenas a companhias aéreas."], "answer": "A", "explanation": "O cadastro obrigatório no Ministério do Turismo é apresentado como mecanismo de governança setorial, condicionando a atuação legal da empresa à sua identificação, regularidade e sujeição à fiscalização pública."}, {"question": "Segundo a Unidade 6, a Lei nº 13.146/2015 (Lei Brasileira de Inclusão / Estatuto da Pessoa com Deficiência) assegura e promove:", "options": ["Exclusivamente o acesso a transporte público urbano.", "O exercício, em condições de igualdade, dos direitos e liberdades fundamentais por pessoa com deficiência, incluindo acesso a bens, serviços, transporte e turismo.", "Apenas o direito ao trabalho remunerado.", "Benefícios fiscais para empresas de turismo, sem relação com acessibilidade.", "A criação do Ministério do Turismo."], "answer": "B", "explanation": "A Lei nº 13.146/2015 assegura e promove, em condições de igualdade, o exercício dos direitos e liberdades fundamentais por pessoa com deficiência, incluindo acesso a bens, serviços, transporte e turismo."}, {"question": "A norma técnica da ABNT que estabelece critérios e parâmetros de acessibilidade a edificações, mobiliário, espaços e equipamentos urbanos, servindo de referência para adequação de hotéis, restaurantes e atrativos turísticos, é conhecida pela sigla:", "options": ["NBR 15401.", "ISO 14001.", "NBR 9050.", "ISO 31000.", "SNUC."], "answer": "C", "explanation": "A NBR 9050 (ABNT) estabelece critérios e parâmetros de acessibilidade a edificações, mobiliário, espaços e equipamentos urbanos, servindo de referência para hotéis, restaurantes e atrativos turísticos."}, {"question": "Segundo a Unidade 7, um processo estruturado de análise de riscos, inspirado em normas como a ISO 31000, costuma seguir quatro etapas. Assinale a alternativa que as apresenta corretamente e na ordem correta:", "options": ["Tratamento, identificação, avaliação e monitoramento.", "Identificação, avaliação, tratamento e monitoramento.", "Monitoramento, tratamento, avaliação e identificação.", "Avaliação, identificação, monitoramento e tratamento.", "Identificação e tratamento, apenas, sem avaliação ou monitoramento."], "answer": "B", "explanation": "As quatro etapas da análise de riscos são: identificação, avaliação, tratamento e monitoramento, nessa ordem."}, {"question": "Na classificação de riscos em turismo apresentada na Unidade 7, escândalos éticos, denúncias de exploração de trabalhadores ou de abuso a comunidades locais são exemplos de qual categoria de risco?", "options": ["Riscos naturais.", "Riscos sanitários.", "Riscos operacionais.", "Riscos reputacionais.", "Riscos ambientais e climáticos."], "answer": "D", "explanation": "Escândalos éticos e denúncias de exploração de trabalhadores ou abuso a comunidades locais são exemplos de riscos reputacionais, categoria distinta de riscos naturais, sanitários, operacionais ou ambientais/climáticos."}, {"question": "Segundo a Unidade 8, o conceito de \"triple bottom line\" descreve a sustentabilidade a partir de três dimensões interdependentes. Assinale a alternativa correta:", "options": ["Ambiental, social e econômica.", "Ética, legal e institucional.", "Segurança, acessibilidade e governança.", "Identificação, avaliação e tratamento.", "Transparência, equidade e prestação de contas."], "answer": "A", "explanation": "O \"triple bottom line\" descreve a sustentabilidade a partir das dimensões ambiental, social e econômica, todas interdependentes."}, {"question": "Segundo a Unidade 8, Responsabilidade Social Corporativa (RSC) é definida no texto como:", "options": ["O cumprimento estrito e exclusivo das exigências legais, sem qualquer iniciativa adicional.", "A integração voluntária, pelas organizações, de preocupações sociais e ambientais em suas operações e na interação com seus stakeholders, indo além do que a lei estritamente exige.", "Um sinônimo exato de governança corporativa, sem qualquer diferença conceitual.", "Uma obrigação exclusiva de empresas públicas, não aplicável ao setor privado.", "Um conceito restrito exclusivamente à hotelaria, sem aplicação a agências ou operadoras."], "answer": "B", "explanation": "RSC é a integração voluntária, pelas organizações, de preocupações sociais e ambientais em suas operações e na interação com stakeholders, indo além do que a lei estritamente exige."}]}];

const PALETTE = {
  ink: "#0E2E2A",
  inkSoft: "#3C5C54",
  paper: "#F5F1E6",
  paperDeep: "#ECE4D0",
  line: "#D8CDB0",
  brass: "#A97A34",
  brassSoft: "#D9B87A",
  green: "#2F6B4A",
  greenSoft: "#E4EFE6",
  red: "#9C3B2E",
  redSoft: "#F3E4E0",
  cream: "#FBF8F1",
};

function useGoogleFonts() {
  useEffect(() => {
    if (document.getElementById("apostila-fonts")) return;
    const link = document.createElement("link");
    link.id = "apostila-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap";
    document.head.appendChild(link);
  }, []);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const LETTERS = ["A", "B", "C", "D", "E"];

function Stamp({ correct }) {
  return (
    <div
      style={{
        position: "absolute",
        top: "14px",
        right: "18px",
        transform: "rotate(-9deg)",
        border: `3px solid ${correct ? PALETTE.green : PALETTE.red}`,
        color: correct ? PALETTE.green : PALETTE.red,
        borderRadius: "8px",
        padding: "4px 14px",
        fontFamily: "'IBM Plex Mono', monospace",
        fontWeight: 700,
        fontSize: "13px",
        letterSpacing: "0.12em",
        opacity: 0.92,
        background: "rgba(255,255,255,0.35)",
        pointerEvents: "none",
        animation: "stampIn 0.35s cubic-bezier(.2,1.4,.4,1)",
        whiteSpace: "nowrap",
        zIndex: 5,
      }}
    >
      {correct ? "CORRETO" : "INCORRETO"}
    </div>
  );
}

function ProgressDots({ total, index }) {
  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: i < index ? PALETTE.brass : i === index ? PALETTE.ink : PALETTE.line,
            transition: "background 0.2s",
          }}
        />
      ))}
    </div>
  );
}

function ChapterBoard({ chapters, chapterStats, onSelect, onReview, totalAnswered, totalCorrect, totalQuestions }) {
  return (
    <div style={{ maxWidth: 780, margin: "0 auto", padding: "28px 20px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            letterSpacing: "0.25em",
            color: PALETTE.brass,
            marginBottom: 8,
          }}
        >
          CADERNO DE PRÁTICA · 135 QUESTÕES
        </div>
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 600,
            fontSize: "clamp(28px, 5vw, 40px)",
            color: PALETTE.ink,
            margin: 0,
            lineHeight: 1.15,
          }}
        >
          Apostila de Turismo
        </h1>
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            color: PALETTE.inkSoft,
            fontSize: 15,
            marginTop: 10,
          }}
        >
          Escolha um capítulo para praticar, com gabarito comentado a cada resposta.
        </p>
      </div>

      <div
        style={{
          border: `1px solid ${PALETTE.line}`,
          borderRadius: 14,
          overflow: "hidden",
          background: PALETTE.cream,
          boxShadow: "0 1px 2px rgba(14,46,42,0.04)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 20px",
            background: PALETTE.ink,
            color: PALETTE.paper,
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            letterSpacing: "0.14em",
          }}
        >
          <span>CAPÍTULO</span>
          <span>PROGRESSO</span>
        </div>

        {chapters.map((ch, idx) => {
          const stat = chapterStats[idx] || { answered: 0, correct: 0 };
          const done = stat.answered >= ch.questions.length;
          return (
            <button
              key={ch.chapter}
              onClick={() => onSelect(idx)}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "16px 20px",
                borderTop: idx === 0 ? "none" : `1px dashed ${PALETTE.line}`,
                background: "transparent",
                border: "none",
                borderTopStyle: idx === 0 ? "none" : "dashed",
                cursor: "pointer",
                textAlign: "left",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = PALETTE.paperDeep)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 14, minWidth: 0 }}>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 13,
                    color: PALETTE.brass,
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {String(ch.chapter).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontWeight: 500,
                    fontSize: 17,
                    color: PALETTE.ink,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {ch.title}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 12,
                    color: done ? PALETTE.green : PALETTE.inkSoft,
                  }}
                >
                  {stat.answered}/{ch.questions.length}
                </span>
                {done && (
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 11,
                      color: PALETTE.green,
                      border: `1px solid ${PALETTE.green}`,
                      borderRadius: 6,
                      padding: "1px 6px",
                    }}
                  >
                    {stat.correct}/{ch.questions.length}
                  </span>
                )}
                <ArrowRight size={15} color={PALETTE.inkSoft} />
              </div>
            </button>
          );
        })}
      </div>

      <button
        onClick={onReview}
        style={{
          width: "100%",
          marginTop: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          padding: "16px 20px",
          borderRadius: 14,
          border: `1.5px dashed ${PALETTE.brass}`,
          background: "rgba(169,122,52,0.06)",
          color: PALETTE.brass,
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontWeight: 600,
          fontSize: 15,
          cursor: "pointer",
        }}
      >
        <Shuffle size={16} />
        Revisão geral — as 135 questões embaralhadas
      </button>

      <div
        style={{
          marginTop: 26,
          textAlign: "center",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 12,
          color: PALETTE.inkSoft,
        }}
      >
        {totalAnswered > 0
          ? `${totalCorrect} acertos em ${totalAnswered} de ${totalQuestions} questões respondidas nesta sessão`
          : `${totalQuestions} questões aguardando você`}
      </div>
    </div>
  );
}

function QuizCard({ chapterLabel, chapterTitle, index, total, item, onAnswered, onNext, isLast, onFinish }) {
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setSelected(null);
    setConfirmed(false);
  }, [item]);

  const isCorrect = confirmed && selected === item.answer;

  const handleConfirm = () => {
    if (selected === null || confirmed) return;
    setConfirmed(true);
    onAnswered(selected === item.answer);
  };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 20px 80px" }}>
      <div
        style={{
          display: "flex",
          borderRadius: 16,
          overflow: "hidden",
          border: `1px solid ${PALETTE.line}`,
          boxShadow: "0 4px 18px rgba(14,46,42,0.08)",
          position: "relative",
          background: PALETTE.cream,
        }}
      >
        {confirmed && <Stamp correct={isCorrect} />}

        {/* Stub */}
        <div
          style={{
            width: 108,
            flexShrink: 0,
            background: PALETTE.ink,
            color: PALETTE.paper,
            padding: "20px 14px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.1em", opacity: 0.7 }}>
              CAP. {String(chapterLabel).padStart(2, "0")}
            </div>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 13,
                fontWeight: 500,
                marginTop: 6,
                lineHeight: 1.25,
                opacity: 0.95,
              }}
            >
              {chapterTitle}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 22, fontWeight: 600, color: PALETTE.brassSoft }}>
              {String(index + 1).padStart(2, "0")}
            </div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, opacity: 0.6 }}>de {total}</div>
          </div>
          {/* perforation */}
          <div
            style={{
              position: "absolute",
              right: -1,
              top: 0,
              bottom: 0,
              width: 0,
              borderRight: `2px dashed ${PALETTE.paper}`,
              opacity: 0.35,
            }}
          />
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: "22px 24px 24px", minWidth: 0 }}>
          <ProgressDots total={total} index={index} />
          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 18,
              lineHeight: 1.45,
              color: PALETTE.ink,
              margin: "14px 0 18px",
              fontWeight: 500,
            }}
          >
            {item.question}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {item.options.map((opt, i) => {
              const letter = LETTERS[i];
              const isSelected = selected === letter;
              const isRight = letter === item.answer;
              let bg = "white";
              let border = PALETTE.line;
              let textColor = PALETTE.ink;
              if (confirmed) {
                if (isRight) {
                  bg = PALETTE.greenSoft;
                  border = PALETTE.green;
                } else if (isSelected && !isRight) {
                  bg = PALETTE.redSoft;
                  border = PALETTE.red;
                }
              } else if (isSelected) {
                bg = "rgba(169,122,52,0.08)";
                border = PALETTE.brass;
              }
              return (
                <button
                  key={letter}
                  disabled={confirmed}
                  onClick={() => setSelected(letter)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    textAlign: "left",
                    padding: "11px 14px",
                    borderRadius: 10,
                    border: `1.5px solid ${border}`,
                    background: bg,
                    cursor: confirmed ? "default" : "pointer",
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: 14.5,
                    color: textColor,
                    lineHeight: 1.4,
                    transition: "background 0.15s, border-color 0.15s",
                  }}
                >
                  <span
                    style={{
                      flexShrink: 0,
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      border: `1.5px solid ${confirmed && isRight ? PALETTE.green : confirmed && isSelected ? PALETTE.red : PALETTE.brass}`,
                      color: confirmed && isRight ? PALETTE.green : confirmed && isSelected && !isRight ? PALETTE.red : PALETTE.brass,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {confirmed && isRight ? <Check size={13} /> : confirmed && isSelected && !isRight ? <X size={13} /> : letter}
                  </span>
                  <span style={{ paddingTop: 1 }}>{opt}</span>
                </button>
              );
            })}
          </div>

          {confirmed && (
            <div
              style={{
                marginTop: 18,
                padding: "14px 16px",
                borderRadius: 10,
                background: PALETTE.paperDeep,
                borderLeft: `3px solid ${PALETTE.brass}`,
                animation: "fadeSlide 0.3s ease",
              }}
            >
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 10.5,
                  letterSpacing: "0.12em",
                  color: PALETTE.brass,
                  marginBottom: 6,
                  fontWeight: 600,
                }}
              >
                GABARITO COMENTADO
              </div>
              <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14, lineHeight: 1.55, color: PALETTE.ink, margin: 0 }}>
                <strong>{item.answer}.</strong> {item.explanation}
              </p>
            </div>
          )}

          <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
            {!confirmed ? (
              <button
                onClick={handleConfirm}
                disabled={selected === null}
                style={{
                  padding: "11px 22px",
                  borderRadius: 10,
                  border: "none",
                  background: selected === null ? PALETTE.line : PALETTE.ink,
                  color: selected === null ? PALETTE.inkSoft : PALETTE.paper,
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: selected === null ? "not-allowed" : "pointer",
                }}
              >
                Confirmar resposta
              </button>
            ) : (
              <button
                onClick={isLast ? onFinish : onNext}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "11px 22px",
                  borderRadius: 10,
                  border: "none",
                  background: PALETTE.brass,
                  color: "white",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                {isLast ? "Ver resultado" : "Próxima pergunta"}
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryScreen({ title, correct, total, onRetry, onMenu }) {
  const pct = Math.round((correct / total) * 100);
  const tone = pct >= 70 ? PALETTE.green : pct >= 40 ? PALETTE.brass : PALETTE.red;
  return (
    <div style={{ maxWidth: 480, margin: "40px auto", padding: "0 20px 60px", textAlign: "center" }}>
      <div
        style={{
          width: 132,
          height: 132,
          borderRadius: "50%",
          border: `4px solid ${tone}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 22px",
          transform: "rotate(-4deg)",
          background: "rgba(255,255,255,0.6)",
        }}
      >
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 34, fontWeight: 700, color: tone }}>{correct}/{total}</div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: tone, letterSpacing: "0.1em" }}>{pct}%</div>
      </div>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, color: PALETTE.ink, margin: "0 0 6px" }}>Capítulo concluído</h2>
      <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: PALETTE.inkSoft, fontSize: 15, marginBottom: 30 }}>
        {title}
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button
          onClick={onRetry}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 20px",
            borderRadius: 10,
            border: `1.5px solid ${PALETTE.brass}`,
            background: "transparent",
            color: PALETTE.brass,
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          <RotateCcw size={15} />
          Refazer capítulo
        </button>
        <button
          onClick={onMenu}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 20px",
            borderRadius: 10,
            border: "none",
            background: PALETTE.ink,
            color: PALETTE.paper,
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          <BookOpen size={15} />
          Voltar ao índice
        </button>
      </div>
    </div>
  );
}

export default function ApostilaQuizApp() {
  useGoogleFonts();

  const chapters = QUESTIONS_DATA;
  const totalQuestions = useMemo(() => chapters.reduce((s, c) => s + c.questions.length, 0), [chapters]);

  const [view, setView] = useState("menu"); // menu | quiz | summary
  const [activeSet, setActiveSet] = useState(null); // { label, title, questions: [] }
  const [qIndex, setQIndex] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);

  const [chapterStats, setChapterStats] = useState({}); // idx -> {answered, correct}
  const [globalAnswered, setGlobalAnswered] = useState(0);
  const [globalCorrect, setGlobalCorrect] = useState(0);

  const activeChapterIdxRef = useRef(null);

  const startChapter = (idx) => {
    activeChapterIdxRef.current = idx;
    const ch = chapters[idx];
    setActiveSet({ label: ch.chapter, title: ch.title, questions: ch.questions });
    setQIndex(0);
    setSessionCorrect(0);
    setView("quiz");
  };

  const startReview = () => {
    activeChapterIdxRef.current = "review";
    const all = shuffle(chapters.flatMap((c) => c.questions));
    setActiveSet({ label: "•", title: "Revisão geral", questions: all });
    setQIndex(0);
    setSessionCorrect(0);
    setView("quiz");
  };

  const handleAnswered = (correct) => {
    if (correct) setSessionCorrect((s) => s + 1);
    setGlobalAnswered((n) => n + 1);
    if (correct) setGlobalCorrect((n) => n + 1);

    const idx = activeChapterIdxRef.current;
    if (idx !== "review" && idx !== null) {
      setChapterStats((prev) => {
        const existing = prev[idx] || { answered: 0, correct: 0 };
        return {
          ...prev,
          [idx]: { answered: existing.answered + 1, correct: existing.correct + (correct ? 1 : 0) },
        };
      });
    }
  };

  const handleNext = () => setQIndex((i) => i + 1);
  const handleFinish = () => setView("summary");

  const handleRetry = () => {
    if (activeChapterIdxRef.current === "review") {
      startReview();
    } else {
      startChapter(activeChapterIdxRef.current);
    }
  };

  const handleMenu = () => {
    setView("menu");
    setActiveSet(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: PALETTE.paper,
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}
    >
      <style>{`
        @keyframes stampIn {
          0% { opacity: 0; transform: rotate(-9deg) scale(1.6); }
          60% { opacity: 0.95; transform: rotate(-9deg) scale(0.95); }
          100% { opacity: 0.92; transform: rotate(-9deg) scale(1); }
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        button:focus-visible {
          outline: 2px solid ${PALETTE.brass};
          outline-offset: 2px;
        }
      `}</style>

      {view !== "menu" && (
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            background: PALETTE.paper,
            borderBottom: `1px solid ${PALETTE.line}`,
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <button
            onClick={handleMenu}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              border: "none",
              background: "transparent",
              color: PALETTE.inkSoft,
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: 13.5,
              cursor: "pointer",
              padding: "6px 8px",
            }}
          >
            <ChevronLeft size={16} />
            Índice
          </button>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12.5, color: PALETTE.brass }}>
            {sessionCorrect} acerto{sessionCorrect === 1 ? "" : "s"} nesta sessão
          </div>
        </div>
      )}

      {view === "menu" && (
        <ChapterBoard
          chapters={chapters}
          chapterStats={chapterStats}
          onSelect={startChapter}
          onReview={startReview}
          totalAnswered={globalAnswered}
          totalCorrect={globalCorrect}
          totalQuestions={totalQuestions}
        />
      )}

      {view === "quiz" && activeSet && (
        <QuizCard
          key={qIndex}
          chapterLabel={activeSet.label}
          chapterTitle={activeSet.title}
          index={qIndex}
          total={activeSet.questions.length}
          item={activeSet.questions[qIndex]}
          onAnswered={handleAnswered}
          onNext={handleNext}
          isLast={qIndex === activeSet.questions.length - 1}
          onFinish={handleFinish}
        />
      )}

      {view === "summary" && activeSet && (
        <SummaryScreen
          title={activeSet.title}
          correct={sessionCorrect}
          total={activeSet.questions.length}
          onRetry={handleRetry}
          onMenu={handleMenu}
        />
      )}
    </div>
  );
}
