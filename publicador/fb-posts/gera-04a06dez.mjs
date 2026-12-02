// Posts de foto e texto de 04, 05 e 06/12/2026 (Direção). Rodar: node publicador/fb-posts/gera-04a06dez.mjs
// 4 por dia (Face: "reel bom e espaçado, não volume" — marketing/PLANO-METAS-DEZ.md), horários em UTC (BRT = Z − 3):
// 07h, 11h, 15h30 e 19h30 BRT, longe dos Reels da grade (08h, 14h, 18h).
// Fotos inéditas no canal (images-api.nasa.gov, fora de data/ids-imagens-usadas.json e dos md5 já usados).
// Céu calculado com astronomy-engine pra São Paulo (_tools/astro).
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const add = (quando, tipo, slug, texto, imagem) => P.push({ slug, quando, tipo, texto: texto.trim(), ...(imagem ? { imagem: IMG + imagem } : {}) });

// ── sexta 04/12 ──────────────────────────────────────────────────────────────
add('2026-12-04T10:00:00Z', 'texto', '04dez-o-sol-e-branco', `
O Sol não é amarelo. A luz dele é branca.

Ele solta luz de todas as cores ao mesmo tempo, e todas juntas formam o branco. Quem vê isso melhor são os astronautas: lá de cima, sem ar no caminho, o Sol aparece branco.

Aqui embaixo, a atmosfera espalha mais o azul pra todo lado (é por isso que o céu é azul). O que chega direto até o seu olho fica um pouquinho puxado pro amarelo. E quando o Sol está baixo, no fim da tarde, o caminho pelo ar fica bem mais comprido e ele vai pro laranja e pro vermelho.

Uma prova do dia a dia: as nuvens. Elas são iluminadas pelo Sol e aparecem brancas, não amarelas.

Ah, e nunca olha direto pro Sol pra conferir. Nem por um instante. ☀️
`);

add('2026-12-04T14:00:00Z', 'foto', '04dez-cabeca-de-cavalo', `
Essa é a Nebulosa Cabeça de Cavalo. E ela fica bem do lado das Três Marias.

Ela é uma nuvem gigante de gás e poeira na constelação de Órion, a uns 1.500 anos-luz daqui. Com luz comum, ela aparece como uma silhueta escura, recortada contra um fundo brilhante, e daí vem o nome.

Essa foto foi feita pelo telescópio espacial Hubble em luz infravermelha, que atravessa a poeira. Por isso a "cabeça" parece transparente, quase de fumaça, e dá pra ver estrelas atrás dela. A imagem foi divulgada em 2013, no aniversário de 23 anos do Hubble.

Pra ver a nebulosa de verdade é preciso telescópio e foto de longa exposição. Mas o lugar onde ela está você acha a olho nu: as Três Marias já aparecem no leste depois das 21h nesta época do ano. 🐴

📷 NASA, ESA e Hubble Heritage Team (STScI/AURA)
`, 'cabeca-de-cavalo-hubble.jpg');

add('2026-12-04T18:30:00Z', 'texto', '04dez-lua-mostra-sempre-o-mesmo-lado', `
Já reparou que a Lua mostra sempre o mesmo "rosto" pra gente? Não é coincidência.

A Lua gira em volta dela mesma, sim. Só que ela leva o mesmo tempo pra dar uma volta em si e uma volta em torno da Terra: uns 27 dias. Por isso fica sempre com o mesmo lado virado pra cá.

Quem fez isso foi a própria Terra. Há bilhões de anos, a gravidade da Terra puxava e deformava a Lua, e esse puxão foi freando o giro dela até travar nesse ritmo. Os astrônomos chamam isso de rotação sincronizada.

E o outro lado não é escuro. Ele recebe Sol do mesmo jeito; só não aparece daqui. A primeira foto do lado de lá foi feita em 1959, pela sonda soviética Luna 3.

Hoje a gente já conhece a Lua inteira. Mas, aqui do chão, todo mundo na Terra vê sempre o mesmo lado dela. 🌕
`);

add('2026-12-04T22:30:00Z', 'texto', '04dez-marte-e-jupiter-de-madrugada', `
Hoje de madrugada tem três pontos brilhantes quase em fila no céu: Júpiter, Marte e uma estrela chamada Régulo.

Calculado pra São Paulo (serve pra quase todo o Brasil):

🟡 Júpiter nasce às 23h30, no leste, um pouco pro lado norte. É o ponto mais brilhante daquela região do céu.

🔴 Marte nasce uns 25 minutos depois, logo ao lado. Ele é bem mais fraco e tem uma cor avermelhada.

⭐ Régulo, a estrela mais brilhante da constelação do Leão, fica entre os dois, quase no meio do caminho.

O melhor horário é entre 2h e 4h30, olhando pro nordeste. Às 4h, os três já estão bem altos no céu. A dupla Marte e Júpiter fica junta assim a semana inteira, se afastando um pouquinho a cada noite.

Céu limpo e boa observação. ✨
`);

// ── sábado 05/12 ─────────────────────────────────────────────────────────────
add('2026-12-05T10:00:00Z', 'texto', '05dez-reveillon-chega-quatro-vezes', `
O Ano-Novo chega no Brasil quatro vezes. O país tem quatro fusos horários.

🏝️ Fernando de Noronha comemora primeiro: lá o relógio está uma hora na frente de Brasília. Quando a ilha estoura os fogos, em Brasília ainda são 23h.

🕛 Uma hora depois é a vez do horário de Brasília: Sul, Sudeste, Nordeste, Goiás, Distrito Federal, Tocantins, Pará e Amapá.

🌳 Mais uma hora e chega a vez de Mato Grosso, Mato Grosso do Sul, Rondônia, Roraima e quase todo o Amazonas.

🌙 E por último o Acre e um pedaço do oeste do Amazonas, duas horas depois de Brasília.

Os fusos existem porque a Terra gira, e o Sol "passa" primeiro pelo leste. Um país do tamanho do Brasil não cabe num relógio só.

Então, se você mora no Acre, dá tempo de ver a virada de todo o resto do Brasil pela TV antes da sua. 🎆
`);

add('2026-12-05T14:00:00Z', 'foto', '05dez-hexagono-de-saturno', `
Tem um hexágono no polo norte de Saturno. Um hexágono de verdade, com seis lados, feito de vento.

Ele é uma corrente de ar que dá a volta no polo e forma essa figura de seis lados, que fica parada no lugar. A forma é mais larga que duas Terras lado a lado. No meio dele, bem no polo, gira um furacão gigante.

A foto foi feita pela sonda Cassini, da NASA, em 2 de abril de 2014, a uns 2,2 milhões de quilômetros de Saturno, com uma câmera que enxerga um pouco além do vermelho. Os anéis aparecem por cima, abertos.

O hexágono foi visto pela primeira vez pelas sondas Voyager, nos anos 1980, e continuava lá quando a Cassini chegou, mais de vinte anos depois. Experimentos com líquido girando em laboratório já conseguiram formar figuras parecidas. 🪐

📷 NASA/JPL-Caltech/Space Science Institute (sonda Cassini)
`, 'hexagono-de-saturno.jpg');

add('2026-12-05T18:30:00Z', 'foto', '05dez-dunas-que-andam-em-marte', `
Essas dunas estão em Marte. E elas andam.

O lugar se chama Nili Patera, uma cratera de vulcão antigo. É um dos campos de dunas mais ativos do planeta: o vento empurra a areia e as dunas vão mudando de lugar, devagarinho.

Os cientistas acompanham isso com a câmera HiRISE, que está numa sonda da NASA em órbita de Marte. Ela tira uma foto nova do mesmo lugar mais ou menos a cada seis semanas, e comparando as fotos dá pra ver a areia se mexer.

O curioso é que o ar de Marte é muito ralo, com menos de 1% da pressão do ar da Terra. Mesmo assim, o vento dá conta de carregar areia.

As cores foram realçadas pra destacar os detalhes. A areia dessas dunas é escura, de rocha vulcânica. 🏜️

📷 NASA/JPL-Caltech/Univ. of Arizona (câmera HiRISE, sonda Mars Reconnaissance Orbiter)
`, 'dunas-nili-patera.jpg');

add('2026-12-05T22:30:00Z', 'texto', '05dez-cores-das-estrelas-de-orion', `
Hoje à noite, olha pro leste por volta das 22h e procura as Três Marias. Perto delas tem duas estrelas de cores bem diferentes.

Uma é Rigel, branca-azulada. A outra é Betelgeuse, laranja-avermelhada. Aqui do Brasil, nesse horário, Rigel fica mais pro alto e Betelgeuse mais embaixo.

A cor de uma estrela conta a temperatura dela. Funciona como a chama do fogão: a parte azul é a mais quente.

Betelgeuse é bem mais fria que o Sol na superfície, por isso puxa pro vermelho. Rigel é bem mais quente que o Sol, por isso é azulada. E o Sol fica no meio do caminho, com luz branca.

As duas são gigantes. Se Betelgeuse estivesse no lugar do Sol, ela engoliria a órbita de Marte.

Repara no contraste hoje. É a forma mais fácil de "medir" a temperatura de uma estrela, sem telescópio. ✨
`);

// ── domingo 06/12 ────────────────────────────────────────────────────────────
add('2026-12-06T10:00:00Z', 'foto', '06dez-nebulosa-helice', `
Esse "olho" no espaço é o que sobra de uma estrela parecida com o Sol depois que ela morre.

É a Nebulosa da Hélice, a uns 700 anos-luz daqui, na constelação de Aquário. Quando uma estrela como o Sol fica sem combustível, ela solta as camadas de fora pro espaço, e o que sobra no meio é um caroço pequeno e muito quente, chamado anã branca.

Essas camadas de gás é que formam o anel colorido. A foto foi feita pelo telescópio espacial Spitzer, da NASA, em luz infravermelha, que o olho não vê; as cores foram escolhidas pra mostrar essa luz.

E esse é o futuro do nosso Sol, daqui a uns 5 bilhões de anos. Ele também vai soltar as camadas e virar uma anã branca, rodeada de gás brilhante, por um tempo. 👁️

📷 NASA/JPL-Caltech (telescópio espacial Spitzer)
`, 'nebulosa-helice-spitzer.jpg');

add('2026-12-06T14:00:00Z', 'texto', '06dez-por-que-nao-sentimos-a-terra-girar', `
Agora, enquanto você lê isso, você está andando a mais de 1.500 km/h. E não sente nada.

A Terra dá uma volta em torno dela mesma por dia. No equador, isso dá uns 1.670 km/h. Em São Paulo, um pouco menos: uns 1.530 km/h. Além disso, a Terra corre em volta do Sol a uns 107 mil km/h.

A gente não sente porque essa velocidade é constante. O corpo só percebe quando a velocidade muda: na arrancada, na freada, na curva.

É igual a um avião em velocidade de cruzeiro. Ele está a uns 900 km/h, mas você toma café sem derramar. Tudo ali dentro, você, o copo e o ar, está indo junto, na mesma velocidade.

Na Terra é a mesma coisa: você, o ar, os prédios e o mar estão todos girando juntos. 🌍
`);

add('2026-12-06T18:30:00Z', 'foto', '06dez-ciclones-no-polo-de-jupiter', `
Isso é o polo sul de Júpiter. Cada círculo dessa imagem é um ciclone.

São seis: cinco girando em volta de um no centro, como uma roda. Ninguém sabia que eles existiam até a sonda Juno, da NASA, passar por cima dos polos de Júpiter, que nunca tinham sido vistos de perto.

A imagem foi feita em 2 de fevereiro de 2017 com uma câmera de infravermelho, que mede o calor que sai do planeta. As partes mais claras são as mais quentes, onde dá pra enxergar mais fundo nas nuvens.

E a figura muda: anos depois, a Juno viu um ciclone novo entrar na roda, que passou de cinco pra seis em volta do centro. Lá no polo, o vento de Júpiter se organiza em desenho geométrico. 🌀

📷 NASA/JPL-Caltech/SwRI/ASI/INAF/JIRAM (sonda Juno)
`, 'ciclones-polo-sul-jupiter.jpg');

add('2026-12-06T22:30:00Z', 'texto', '06dez-por-que-a-lua-nao-cai', `
Por que a Lua não cai na Terra? Resposta curiosa: ela cai, o tempo todo. Só que nunca acerta.

A Lua anda de lado a uns 3.700 km/h. A gravidade da Terra puxa ela pra cá sem parar, e esse puxão vai entortando o caminho dela. Ela cai um pouquinho em direção à Terra, mas como está andando rápido de lado, quando "desce", já passou. E aí fica dando voltas.

Quem explicou isso foi Isaac Newton, há mais de 300 anos, com um exemplo: imagine um canhão no alto de uma montanha. Uma bala lenta cai perto. Uma mais rápida cai mais longe. Uma rápida o suficiente cai pra sempre, porque a Terra é redonda e o chão vai "fugindo" debaixo dela.

É assim que funciona qualquer coisa em órbita, inclusive a Estação Espacial e os astronautas lá dentro: estão caindo junto, em volta da Terra. 🌙
`);

const FILA = 'publicador/fb-posts/fila.json';
const atual = fs.existsSync(FILA) ? JSON.parse(fs.readFileSync(FILA, 'utf8')) : [];
const novos = P.filter(p => !atual.some(a => a.slug === p.slug));
fs.writeFileSync(FILA, JSON.stringify([...atual, ...novos], null, 2).replace(/\n/g, '\r\n') + '\r\n');
console.log('adicionados', novos.length, 'total', atual.length + novos.length);
