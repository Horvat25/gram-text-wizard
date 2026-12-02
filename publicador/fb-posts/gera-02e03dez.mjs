// Posts de foto e texto de 02 e 03/12/2026 (Direção). Rodar: node publicador/fb-posts/gera-02e03dez.mjs
// Horários em UTC (BRT = Z − 3): 07h, 09h30, 11h, 12h30, 15h30 e 19h30 BRT, longe dos Reels da grade (08h, 14h, 18h).
// Fotos inéditas no canal (images-api.nasa.gov, fora de data/ids-imagens-usadas.json e dos md5 já usados).
// Céu calculado com astronomy-engine pra São Paulo (_tools/astro).
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const add = (quando, tipo, slug, texto, imagem) => P.push({ slug, quando, tipo, texto: texto.trim(), ...(imagem ? { imagem: IMG + imagem } : {}) });

// ── quarta 02/12 ─────────────────────────────────────────────────────────────
add('2026-12-02T10:00:00Z', 'foto', '02dez-rastro-da-nuvem-de-magalhaes', `
Essa mancha azul-clara embaixo da imagem é um rastro. E quem deixou esse rastro é uma galáxia que dá pra ver a olho nu do Brasil.

A imagem é um mapa das estrelas mais distantes que cercam a Via Láctea, numa região chamada halo, entre 200 mil e 325 mil anos-luz do centro da nossa galáxia. Ele foi montado com dados de dois telescópios espaciais: o Gaia, da Agência Espacial Europeia, e o WISE, da NASA.

O azul mais claro mostra onde tem mais estrelas. E o que apareceu foi uma esteira, como a de um barco: a Grande Nuvem de Magalhães, uma galáxia menor que gira em volta da nossa, arrasta as estrelas do halo enquanto passa.

Ela é tão pesada que chega a puxar o disco da Via Láctea um pouco pro lado. E um dia vai se fundir com a gente.

Quem mora no Sul e no Sudeste consegue ver a Grande Nuvem de Magalhães num céu bem escuro, longe da cidade: parece um pedacinho de nuvem parado perto do horizonte sul, que não sai do lugar quando as nuvens de verdade passam. 🌌

📷 NASA/ESA/JPL-Caltech/Conroy et al. 2021 (dados do Gaia e do WISE)
`, 'halo-via-lactea-gaia.jpg');

add('2026-12-02T12:30:00Z', 'texto', '02dez-lua-gigante-no-horizonte', `
A Lua não fica maior quando está perto do horizonte. Ela só parece.

Pode tirar uma foto dela nascendo, enorme e alaranjada, e outra umas horas depois, lá no alto. Com o mesmo zoom, as duas fotos mostram a Lua exatamente do mesmo tamanho. Na verdade, quando ela está no alto, fica até um tiquinho mais perto de você.

O que muda é o seu cérebro. Perto do horizonte, a Lua aparece ao lado de prédios, morros e árvores, e o cérebro usa essas coisas como régua. No alto, sozinha no céu, ela não tem nada pra comparar.

Esse efeito tem nome: ilusão da Lua. Ele já era discutido há uns 2 mil anos, na Grécia antiga, e até hoje os cientistas não fecharam uma explicação única pra ele.

Um teste fácil: na próxima Lua grandona no horizonte, estica o braço e cobre ela com a unha do dedo mindinho. Depois faz o mesmo quando ela estiver no alto. A unha cobre igualzinho. 🌕
`);

add('2026-12-02T14:00:00Z', 'foto', '02dez-lencois-vistos-do-espaco', `
Isso não é neve. É o Maranhão visto da Estação Espacial Internacional.

As faixas brancas são as dunas dos Lençóis Maranhenses, no litoral norte do Brasil. As manchas escuras entre elas são lagoas de água doce. A foto foi feita em setembro de 2003 por um astronauta da Expedição 7, a uns 400 quilômetros de altura.

O vento que sopra do Oceano Atlântico, vindo do leste, empurra a areia branca da praia pra dentro do continente e vai formando as dunas, uma atrás da outra.

E as lagoas não são do mar: são água da chuva. No primeiro semestre chove muito por lá, a água fica presa entre as dunas e as lagoas enchem. Por isso o melhor jeito de ver os Lençóis cheios é no meio do ano.

Lá de cima, um dos lugares mais bonitos do Brasil parece um lençol amarrotado, que foi justamente o que deu o nome. 🌊

📷 NASA (tripulação da Expedição 7 da Estação Espacial Internacional)
`, 'lencois-maranhenses-iss.jpg');

add('2026-12-02T15:30:00Z', 'texto', '02dez-por-que-o-ceu-e-azul', `
A luz do Sol é branca. Então por que o céu é azul?

A luz branca é uma mistura de todas as cores. Quando ela entra na atmosfera, bate nas moléculas do ar, e essas moléculas espalham muito mais a luz azul do que a vermelha. O azul acaba ricocheteando pra todo lado, e de qualquer direção que você olhe chega um pouco desse azul espalhado. O resultado é um céu inteiro azul.

E no fim da tarde? Com o Sol baixo, a luz atravessa um caminho de ar muito mais comprido até chegar em você. No meio do caminho, quase todo o azul já foi espalhado pros lados. O que sobra é o laranja e o vermelho do pôr do Sol.

Na Lua, que não tem ar, o céu é preto mesmo de dia, com o Sol brilhando no meio. Em Marte, que tem um ar fininho e cheio de poeira, acontece o contrário da Terra: o céu do dia é meio caramelo, e o pôr do Sol é azulado. 🌅
`);

add('2026-12-02T18:30:00Z', 'foto', '02dez-cometa-67p-de-perto', `
Essa é a cara de um cometa de verdade, fotografada a 23 quilômetros de distância.

É o cometa 67P, uma pedra de gelo e poeira de uns 4 quilômetros, com o formato de um patinho de borracha: duas bolas grudadas por um "pescoço".

Quem tirou a foto foi a sonda Rosetta, da Agência Espacial Europeia, no dia 29 de setembro de 2016. Ela passou dois anos acompanhando o cometa, e foi dela que saiu o robozinho Philae, o primeiro a pousar num cometa, em novembro de 2014.

No dia seguinte a essa foto, a Rosetta fez a última manobra: desceu devagar e pousou na superfície do cometa, de propósito, mandando imagens até o fim. A missão acabou ali.

O 67P dá uma volta no Sol a cada 6 anos e meio. E a Rosetta continua lá, pousada nele, viajando junto até hoje. ☄️

📷 ESA/Rosetta/MPS (câmera OSIRIS), via NASA
`, 'cometa-67p-rosetta.jpg');

add('2026-12-02T22:30:00Z', 'texto', '02dez-lua-se-afastando', `
A Lua está indo embora. Devagar, mas está.

Todo ano ela se afasta uns 3,8 centímetros da Terra. É mais ou menos a velocidade com que a sua unha cresce.

Como a gente sabe disso com tanta precisão? Os astronautas das missões Apollo deixaram espelhos na superfície da Lua. Até hoje observatórios aqui na Terra disparam um laser nesses espelhos e cronometram quanto tempo a luz leva pra ir e voltar: um pouco mais de 2,5 segundos.

E por que ela se afasta? Por causa das marés. A Lua puxa os oceanos, a Terra gira mais rápido que a Lua dá a volta, e esse "empurra-empurra" vai tirando um pouquinho de rotação da Terra e passando pra Lua, que sobe de órbita.

O preço disso: o dia na Terra fica uns 2 milésimos de segundo mais comprido a cada século. Na época dos dinossauros, o dia tinha menos de 24 horas. 🌙
`);

// ── quinta 03/12 ─────────────────────────────────────────────────────────────
add('2026-12-03T10:00:00Z', 'texto', '03dez-verao-nao-e-distancia', `
Daqui a um mês, a Terra vai passar no ponto da órbita mais perto do Sol. E no hemisfério norte vai ser pleno inverno.

Pelas contas, a passagem mais perto acontece na virada de 2 pra 3 de janeiro de 2027: a Terra fica a uns 147,1 milhões de quilômetros do Sol. Em julho ela vai estar no ponto mais longe, a uns 152 milhões.

Ou seja: a distância muda pouco, e não é ela que faz o verão.

O que faz o verão é a inclinação da Terra. O eixo dela é torto, uns 23,4 graus. Em dezembro, o hemisfério sul fica virado pro Sol: o Sol passa mais alto no céu, a luz chega mais "de frente" e os dias são mais longos. Pros Estados Unidos e a Europa, é o contrário: Sol baixo, dia curto, frio.

Por isso o Natal aqui é de calor e de dia comprido, e lá em cima é de neve, no mesmo dia e com o mesmo Sol. ☀️
`);

add('2026-12-03T12:30:00Z', 'foto', '03dez-aurora-austral-da-estacao', `
Essas cortinas verdes são uma aurora austral, a aurora do hemisfério sul, vista de cima.

A foto foi feita em 8 de abril de 2020 da Estação Espacial Internacional, sobre o Oceano Índico, perto do ponto mais ao sul da órbita dela. A estação voa a uns 400 quilômetros de altura, acima da própria aurora.

A aurora acontece quando partículas que vêm do Sol batem no campo magnético da Terra e são levadas pros polos. Lá, elas trombam com o ar lá no alto e fazem ele brilhar, como numa lâmpada de neon. O verde vem do oxigênio, a uns 100 a 250 quilômetros de altura.

Do chão, as auroras austrais aparecem na Antártida, no sul da Austrália, na Nova Zelândia e no extremo sul da Argentina e do Chile. No Brasil é muito raro, só nas tempestades solares mais fortes, e mesmo assim baixinha no horizonte sul. 💚

📷 NASA (tripulação da Expedição 62 da Estação Espacial Internacional)
`, 'aurora-austral-iss.jpg');

add('2026-12-03T14:00:00Z', 'texto', '03dez-o-que-e-ano-luz', `
"Ano-luz" parece medida de tempo, mas é de distância. É o quanto a luz anda em um ano.

E a luz é rápida: quase 300 mil quilômetros por segundo. Em um segundo, ela daria umas 7 voltas e meia na Terra. A distância entre São Paulo e o Rio, a luz percorre em pouco mais de um milésimo de segundo.

Em um ano inteiro andando nessa velocidade, ela percorre uns 9,5 trilhões de quilômetros. Isso é um ano-luz.

Pra ter uma ideia:
☀️ O Sol está a 8 minutos-luz.
⭐ A estrela mais perto, Próxima Centauri, está a 4,2 anos-luz.
🌌 O centro da Via Láctea, a uns 26 mil anos-luz.
🌀 A galáxia de Andrômeda, a uns 2,5 milhões de anos-luz.

Por isso os astrônomos usam ano-luz: em quilômetros, os números ficam grandes demais pra fazer sentido. ✨
`);

add('2026-12-03T15:30:00Z', 'foto', '03dez-galaxia-roda-de-carroca', `
Esse anel azul é uma onda. Uma onda de estrelas recém-nascidas, como a que se forma quando você joga uma pedra na água.

É a galáxia Roda de Carroça, a uns 500 milhões de anos-luz daqui, na constelação do Escultor, que fica no céu do hemisfério sul.

Há muito tempo, uma galáxia menor atravessou o meio dela. A trombada espalhou uma onda que foi se abrindo do centro pra fora, comprimindo o gás no caminho. E gás apertado vira estrela nova. O anel azul é onde essas estrelas jovens e quentes estão nascendo agora.

A imagem é em cores falsas, feita com dados do telescópio espacial GALEX, da NASA, que enxerga a luz ultravioleta. O azul do anel é essa luz que o olho não vê, vinda das estrelas mais jovens.

E o anel continua crescendo. Daqui a milhões de anos, a Roda de Carroça vai ter outra cara. 🌀

📷 NASA/JPL-Caltech (telescópio espacial GALEX)
`, 'galaxia-roda-de-carroca.jpg');

add('2026-12-03T18:30:00Z', 'foto', '03dez-lagos-de-tita', `
Isso parece um mapa de praia, mas é Titã, a maior lua de Saturno. E esses lagos e mares não são de água.

As manchas azul-escuras são mares e lagos de metano e etano, que aqui na Terra são gás de cozinha e combustível. Lá é tão frio, uns 180 graus abaixo de zero, que eles ficam líquidos e enchem lagos de verdade, com chuva, rios e litoral.

A imagem foi feita pela sonda Cassini, da NASA, usando radar, porque Titã é coberta por uma névoa laranja grossa que não deixa ver o chão. As cores foram acrescentadas pra separar o que é líquido do que é terra.

Os dois maiores mares têm nome: Kraken e Ligeia. O Kraken é maior que o Mar Cáspio.

Titã é o único lugar do Sistema Solar, além da Terra, com líquido parado na superfície. 🪐

📷 NASA/JPL-Caltech/ASI/USGS (radar da sonda Cassini)
`, 'tita-lagos-cassini.jpg');

add('2026-12-03T22:30:00Z', 'texto', '03dez-guia-do-ceu-fim-de-semana', `
O que dá pra ver no céu neste fim de semana, calculado pra São Paulo (serve pra quase todo o Brasil):

🌙 Sábado (5), de madrugada: a Lua fininha nasce às 2h30 e Vênus logo depois, às 2h50. Lá pelas 4h30, os dois estão juntinhos no leste, bem acima do horizonte. Vênus é o ponto mais brilhante do céu depois da Lua. O Sol nasce às 5h11, então vale olhar antes das 5h.

🪐 Toda noite: Saturno aparece logo que escurece, alto, pro lado do noroeste. Ele parece uma estrela amarelada que não pisca e se põe perto da 1h45.

🟠 Perto da meia-noite: Júpiter nasce no leste, muito brilhante, e Marte, avermelhado e mais fraco, logo depois.

🌑 Dia 8, terça: Lua nova. É o começo das noites mais escuras do mês, e abre caminho pra chuva de meteoros Geminídeas, que tem o pico na madrugada de 13 pra 14.

Céu limpo e boa observação. ✨
`);

const FILA = 'publicador/fb-posts/fila.json';
const atual = fs.existsSync(FILA) ? JSON.parse(fs.readFileSync(FILA, 'utf8')) : [];
const novos = P.filter(p => !atual.some(a => a.slug === p.slug));
fs.writeFileSync(FILA, JSON.stringify([...atual, ...novos], null, 2).replace(/\n/g, '\r\n') + '\r\n');
console.log('adicionados', novos.length, 'total', atual.length + novos.length);
