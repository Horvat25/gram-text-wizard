// Posts de foto e texto de 13, 14 e 15/12/2026 (volta do feed depois da pausa de 07–12/12; Marcelo escolheu "4 por dia" em 12/12).
// Rodar: node publicador/fb-posts/gera-13a15dez.mjs
// 4 por dia, horários em UTC (BRT = Z − 3): 07h, 11h, 15h30 e 19h30 BRT, longe dos Reels da grade (08h, 14h, 18h).
// Fotos inéditas no canal (images-api.nasa.gov, domínio público), nenhuma com pessoas.
// Céu calculado com astronomy-engine pra São Paulo: Lua (20–38%) se põe 22h20–23h25; Saturno alto no noroeste ao anoitecer;
// Geminídeas: noite de 13 pra 14/12, radiante perto de Castor e Pólux (Gêmeos), melhor depois da 1h.
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const add = (quando, tipo, slug, texto, imagem) => P.push({ slug, quando, tipo, texto: texto.trim(), ...(imagem ? { imagem: IMG + imagem } : {}) });

// ── domingo 13/12 ────────────────────────────────────────────────────────────
add('2026-12-13T10:00:00Z', 'foto', '13dez-selfie-do-curiosity-em-marte', `
Esse robô tirou uma selfie em Marte. E ninguém segurou a câmera.

É o Curiosity, um jipe-robô da NASA do tamanho de um carro, que pousou em Marte em agosto de 2012 e está lá até hoje. A foto foi feita em 2015, num lugar chamado Buckskin, no pé de uma montanha de 5 km de altura, o Monte Sharp.

O truque: na ponta do braço do robô tem uma câmera. Ele tira dezenas de fotos, cada uma num ângulo, e depois as imagens são juntas como um quebra-cabeça. O braço some porque fica fora de cada pedacinho da montagem.

Repara no buraquinho no chão, na frente das rodas. É ali que o Curiosity fura a rocha e "prova" o pó pra descobrir do que Marte é feito. 🤖

📷 NASA/JPL-Caltech/MSSS (jipe-robô Curiosity)
`, 'curiosity-selfie-buckskin.jpg');

add('2026-12-13T14:00:00Z', 'foto', '13dez-quantas-terras-cabem-no-sol', `
Cabem cerca de 1,3 milhão de Terras dentro do Sol.

Pra comparar o tamanho: o Sol tem uns 1,4 milhão de km de largura, 109 vezes a largura da Terra. Se a Terra fosse uma ervilha, o Sol seria uma bola de mais de 1 metro.

E o peso é ainda mais impressionante. O Sol sozinho tem 99,8% de toda a massa do Sistema Solar. Júpiter, a Terra e todo o resto juntos dividem os 0,2% que sobram.

Mesmo assim, entre as estrelas, ele é uma estrela comum, de tamanho médio. Existem estrelas tão grandes que o Sol caberia milhões de vezes dentro delas.

Nessa foto, aquela bolinha preta lá no alto é Vênus, um planeta quase do tamanho da Terra, passando na frente do Sol em 2012. Dá a ideia certinha da escala.

E nunca olha direto pro Sol, nem por um instante. ☀️

📷 NASA/SDO (Observatório de Dinâmica Solar)
`, 'sol-transito-de-venus-sdo.jpg');

add('2026-12-13T18:30:00Z', 'foto', '13dez-encelado-a-lua-que-espirra-agua', `
Essa lua de Saturno espirra água pro espaço.

É Encélado, uma lua pequena, com uns 500 km de largura, coberta de gelo. No polo sul dela há rachaduras compridas, e delas saem jatos de vapor d'água e grãos de gelo, centenas de quilômetros pra cima. São esses jatos que aparecem brilhando nesta foto, iluminados por trás pelo Sol.

Quem descobriu foi a sonda Cassini, da NASA, em 2005. Depois ela atravessou os jatos de propósito e "provou" o que tinha ali: água salgada e moléculas com carbono.

Isso quer dizer que, debaixo do gelo, Encélado tem um oceano inteiro de água líquida. É um dos lugares do Sistema Solar onde os cientistas mais querem procurar sinais de vida. 💧

📷 NASA/JPL/Space Science Institute (sonda Cassini)
`, 'encelado-jatos-cassini.jpg');

add('2026-12-13T22:30:00Z', 'foto', '13dez-geminideas-hoje-como-ver', `
Hoje à noite tem chuva de meteoros. E ela vem de uma pedra, não de um cometa.

São as Geminídeas. O pico é agora, na madrugada de domingo pra segunda (13 pra 14). Quase toda chuva de meteoros vem da poeira de um cometa, mas esta vem de um asteroide: o Faetonte, uma pedra de uns 5 km de largura.

O Faetonte passa muito perto do Sol, mais perto que Mercúrio. Ele esquenta tanto que racha e solta pedacinhos. Todo dezembro a Terra atravessa esse rastro, e cada grão que entra no ar a toda velocidade vira um risco de luz.

Como ver, de qualquer lugar do Brasil:
🌙 a Lua se põe por volta das 22h30, e o céu fica escuro
🕐 o melhor horário é depois da 1h, até começar a clarear
👀 olha pro norte e pro nordeste, perto das Três Marias e da constelação de Gêmeos
🌳 longe das luzes da cidade, deitado, e deixa o olho se acostumar por uns 20 minutos

Aqui no hemisfério sul a gente vê menos que no norte, mas num céu escuro dá pra contar dezenas de meteoros por hora. Não precisa de telescópio nem binóculo: é só olho mesmo. ☄️

📷 NASA/Bill Ingalls (meteoro riscando o céu numa chuva de meteoros em 2021, nos Estados Unidos)
`, 'meteoro-ceu-escuro-nasa.jpg');

// ── segunda 14/12 ────────────────────────────────────────────────────────────
add('2026-12-14T10:00:00Z', 'foto', '14dez-cratera-do-meteoro', `
Esse buraco no deserto foi feito por uma pedra que caiu do céu.

É a Cratera do Meteoro, no Arizona, nos Estados Unidos. Ela tem 1,3 km de largura e 174 metros de fundura. Um prédio de 50 andares caberia inteiro lá dentro, sem aparecer na borda.

A pedra que fez esse estrago era um meteorito de ferro com uns 50 metros de largura. Ela caiu há uns 50 mil anos, a mais de 40 mil km/h, e a explosão abriu o buraco em segundos.

É uma das crateras de impacto mais bem conservadas do mundo, porque o deserto seco quase não apaga as marcas. Foi estudando ela que os cientistas entenderam como as crateras da Lua foram formadas. 🌑

📷 NASA/GSFC/METI/ERSDAC/JAROS e equipe ASTER EUA/Japão
`, 'cratera-do-meteoro-arizona.jpg');

add('2026-12-14T14:00:00Z', 'foto', '14dez-io-a-lua-dos-vulcoes', `
Esse é o lugar com mais vulcões ativos de todo o Sistema Solar. E ele é uma lua.

É Io, uma das luas de Júpiter, quase do tamanho da nossa Lua. Ela tem centenas de vulcões em atividade, alguns cuspindo material a centenas de quilômetros de altura. Essas cores amarelas, laranjas e brancas são principalmente enxofre, que cobre o chão inteiro.

De onde vem tanto calor? De Júpiter. A gravidade do planeta gigante aperta e solta Io o tempo todo enquanto ela dá a volta nele, como quem amassa uma bolinha na mão. Esse aperta-e-solta esquenta o interior e derrete a rocha.

Essa é a cor verdadeira, do jeito que o olho veria. A foto foi feita pela sonda Galileo, da NASA, que estudou Júpiter e as luas dele de 1995 a 2003. 🌋

📷 NASA/JPL/University of Arizona (sonda Galileo)
`, 'io-cor-verdadeira-galileo.jpg');

add('2026-12-14T18:30:00Z', 'foto', '14dez-por-que-a-noite-e-escura', `
Se o Universo tem bilhões de bilhões de estrelas, por que a noite é escura?

Parece pergunta boba, mas ela intrigou os cientistas por séculos. Pensa assim: se as estrelas fossem infinitas e eternas, pra qualquer lado que você olhasse teria uma estrela. O céu inteiro brilharia como a superfície do Sol, de dia e de noite.

A resposta é que o Universo tem idade: uns 13,8 bilhões de anos. A luz demora pra viajar, então a gente só enxerga as estrelas cuja luz já teve tempo de chegar aqui. Da maior parte do Universo, a luz ainda está a caminho.

E tem mais: o Universo está se expandindo. A luz das galáxias muito distantes chega esticada, perde energia e sai do que o olho consegue ver.

Essa foto do Hubble mostra um pedacinho minúsculo de céu "vazio". Ele está cheio de galáxias, cada uma com bilhões de estrelas. Só que a escuridão em volta continua ali. 🌌

📷 R. Williams (STScI), equipe do Hubble Deep Field e NASA (telescópio espacial Hubble)
`, 'hubble-deep-field.jpg');

add('2026-12-14T22:30:00Z', 'foto', '14dez-saturno-esta-no-ceu-agora', `
Olha pra cima hoje à noite: Saturno está lá, bem alto no céu.

Depois que escurece, por volta das 20h, procura um ponto amarelado e firme, alto, pro lado norte e noroeste. Ele não pisca como as estrelas. É Saturno, a mais de 1,3 bilhão de km daqui. Ele fica no céu até perto da 1h da manhã.

A olho nu, ele parece só uma estrelinha. Com uma lunetinha simples, que aumente umas 30 vezes, já dá pra ver os anéis. É uma das visões mais bonitas pra quem está começando.

Essa foto é bem mais de perto: foi feita pela sonda Cassini, da NASA, que ficou 13 anos dando voltas em Saturno. Os anéis são bilhões de pedaços de gelo e rocha, alguns do tamanho de um grão de areia, outros do tamanho de uma casa. 🪐

📷 NASA/JPL/Space Science Institute (sonda Cassini)
`, 'saturno-retrato-cassini.jpg');

// ── terça 15/12 ──────────────────────────────────────────────────────────────
add('2026-12-15T10:00:00Z', 'foto', '15dez-ceres-os-pontos-brilhantes', `
Esses pontos brilhantes no meio da cratera intrigaram os cientistas por meses.

Estamos em Ceres, o maior objeto do cinturão de asteroides, entre Marte e Júpiter. Ele tem uns 940 km de largura e é chamado de planeta anão. Em 2015, a sonda Dawn, da NASA, chegou perto e viu essas manchas brancas brilhando dentro da cratera Occator.

Primeiro surgiram palpites de tudo que é tipo, de gelo a metal. A resposta: é sal. Debaixo da superfície tem água muito salgada. Ela sobe por rachaduras, a água evapora no espaço, e o sal fica pra trás, como numa salina.

Ou seja: até num "asteroide" gelado, longe do Sol, tem água escondida por baixo. 🧂

📷 NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (sonda Dawn)
`, 'ceres-occator-dawn.jpg');

add('2026-12-15T14:00:00Z', 'foto', '15dez-por-que-planeta-e-redondo', `
Por que a Terra é uma bola, mas essa lua de Marte parece uma batata?

Essa batata é Fobos, uma das duas luas de Marte. Ela tem só uns 27 km no lado mais comprido, é menor que a cidade de São Paulo.

A explicação é a gravidade. Tudo que tem massa puxa as coisas pro próprio centro. Num corpo grande, esse puxão é tão forte que vai amassando as partes que sobram pra fora até ficar tudo à mesma distância do centro. E a forma que tem tudo à mesma distância do centro é a bola.

Fobos é pequena demais. A gravidade dela é fraca e não consegue vencer a dureza da rocha, então fica com o formato que tiver.

A conta aproximada: um corpo de rocha precisa ter umas centenas de quilômetros de largura pra virar bola. Abaixo disso, vira batata. 🥔

📷 NASA/JPL-Caltech/University of Arizona (câmera HiRISE, sonda Mars Reconnaissance Orbiter)
`, 'fobos-hirise.jpg');

add('2026-12-15T18:30:00Z', 'foto', '15dez-rosa-de-galaxias', `
Isso parece uma rosa. Mas são duas galáxias se puxando.

O nome é Arp 273, e ela fica a uns 300 milhões de anos-luz daqui. A galáxia de cima, maior, foi entortada pela gravidade da de baixo, que passou perto dela. Essa passagem esticou os braços da galáxia grande e deixou esse desenho de pétalas.

Os pontos azuis nos braços são aglomerados de estrelas novas e muito quentes. O encontro apertou as nuvens de gás e fez nascer estrela em grande quantidade.

A foto foi divulgada pelo telescópio Hubble em 2011, pra comemorar os 21 anos dele no espaço. E daqui a uns 4,5 bilhões de anos, a nossa Via Láctea vai passar por um encontro parecido com a galáxia de Andrômeda. 🌹

📷 NASA, ESA e Hubble Heritage Team (STScI/AURA)
`, 'arp273-hubble.jpg');

add('2026-12-15T22:30:00Z', 'foto', '15dez-tritao-a-lua-que-anda-ao-contrario', `
Essa lua anda na contramão. E por isso ela pode ter vindo de fora.

É Tritão, a maior lua de Netuno. Quase todas as luas grandes do Sistema Solar dão a volta no planeta no mesmo sentido em que ele gira. Tritão vai no sentido contrário.

A explicação mais aceita é que Tritão não nasceu ali. Ela seria um objeto do cinturão de Kuiper, a mesma região onde fica Plutão, que passou perto demais de Netuno e foi capturado pela gravidade dele.

É também um dos lugares mais frios já fotografados: uns 235 graus abaixo de zero. Mesmo assim, a sonda Voyager 2 viu gêiseres soltando gás e poeira escura, quando passou por lá em 1989. Até hoje, foi a única visita. 🧊

📷 NASA/JPL/USGS (sonda Voyager 2)
`, 'tritao-voyager2.jpg');

const FILA = 'publicador/fb-posts/fila.json';
const atual = fs.existsSync(FILA) ? JSON.parse(fs.readFileSync(FILA, 'utf8')) : [];
const novos = P.filter(p => !atual.some(a => a.slug === p.slug));
fs.writeFileSync(FILA, JSON.stringify([...atual, ...novos], null, 2).replace(/\n/g, '\r\n') + '\r\n');
console.log('adicionados', novos.length, 'total', atual.length + novos.length);
