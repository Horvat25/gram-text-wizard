// Posts de foto e texto de 30/11 (noite) e 01/12/2026 (Direção). Rodar: node publicador/fb-posts/gera-30nov-01dez.mjs
// Horários em UTC (BRT = Z − 3). Reels de hoje: 16Z, 17Z e 21Z; amanhã 11Z, 17Z e 21Z. Céu calculado (astronomy-engine, São Paulo).
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const add = (quando, tipo, slug, texto, imagem) => P.push({ slug, quando, tipo, texto: texto.trim(), ...(imagem ? { imagem: IMG + imagem } : {}) });

add('2026-11-30T22:30:00Z', 'foto', '30nov-nebulosa-do-caranguejo', `
Essa nuvem colorida é o que sobrou de uma estrela que explodiu, e a explosão foi vista daqui da Terra no ano de 1054.

Astrônomos chineses anotaram uma "estrela convidada" que apareceu de repente no céu. Segundo os registros, ela ficou visível até de dia por umas três semanas.

Hoje, quase mil anos depois, o lugar onde ela estava virou a Nebulosa do Caranguejo: uma nuvem de gás com uns 11 anos-luz de largura, a uns 6.500 anos-luz daqui, que continua se espalhando.

E no meio dela sobrou o caroço da estrela: um pulsar, uma bola do tamanho de uma cidade que gira cerca de 30 vezes por segundo.

A nebulosa fica na constelação do Touro, que nestas noites de verão aparece no céu do Brasil. Mas só dá pra ver com telescópio. 🌌

📷 NASA, ESA, J. Hester e A. Loll (Arizona State University) — telescópio Hubble
`, 'caranguejo-hubble.jpg');

add('2026-12-01T00:00:00Z', 'texto', '30nov-nascer-do-sol-mais-cedo', `
Uma curiosidade que quase ninguém sabe: o nascer do Sol mais cedo do ano já passou.

Em São Paulo, nesta última semana de novembro, o Sol nasceu às 5h11. Daqui até o fim do ano ele já começa a nascer um pouquinho mais tarde, mesmo com os dias ainda crescendo.

E o pôr do Sol mais tarde do ano ainda nem chegou: vai ser lá por meados de janeiro, perto das 18h58.

Mas o dia mais longo não é 21 de dezembro? É. O que acontece é que o "meio-dia do Sol" não cai sempre na mesma hora do relógio. Como a órbita da Terra não é um círculo perfeito e o eixo dela é inclinado, o Sol adianta e atrasa alguns minutos ao longo do ano. Por isso o nascer mais cedo e o pôr mais tarde não acontecem no mesmo dia.

Quem acorda cedo já ganhou o melhor do verão. Quem gosta de fim de tarde, ainda vai ganhar. ☀️
`);

add('2026-12-01T10:00:00Z', 'texto', '01dez-dezembro-no-ceu', `
O que tem no céu em dezembro, calculado pro Brasil:

🌑 Dia 8: Lua nova. As noites ficam escuras, ótimas pra ver estrelas longe da cidade.

☄️ Madrugada de 13 pra 14: pico da chuva de meteoros Geminídeas, uma das mais fortes do ano. Como a Lua vai estar fininha e se põe cedo, o céu fica escuro. Olha pro nordeste depois da meia-noite, longe das luzes.

☀️ Dia 21, às 17h50: solstício de verão. É o dia mais longo do ano no hemisfério sul.

🌕 Noite do dia 23: Lua cheia, ainda mais perto da Terra que a superlua de novembro. Na véspera de Natal ela continua quase cheia, grandona no céu.

🪐 E o mês inteiro: Saturno alto logo que escurece, Júpiter e Marte subindo perto da meia-noite, e Vênus, o astro mais brilhante, no leste antes do Sol nascer.
`);

add('2026-12-01T12:30:00Z', 'foto', '01dez-bolinha-azul-apollo17', `
Repara no sul da foto: aquela massa branca embaixo é a Antártida.

Essa é uma das fotos mais famosas da história. Ela foi feita em 7 de dezembro de 1972 pela tripulação da Apollo 17, a última missão a levar gente até a Lua, a uns 29 mil quilômetros da Terra.

Dá pra ver a África inteira, a Península Arábica no alto e Madagascar à direita. E o detalhe que deixa a foto especial: o Sol estava atrás da nave, então a Terra aparece inteirinha iluminada, sem nenhum pedaço de noite.

Na semana que vem, essa foto faz 54 anos. E desde 1972 nenhum ser humano voltou a se afastar tanto da Terra a ponto de vê-la redonda assim pela janela, até a missão Artemis II, em 2026. 🌍

📷 NASA (tripulação da Apollo 17)
`, 'bolinha-azul-apollo17.jpg');

add('2026-12-01T15:30:00Z', 'texto', '01dez-quanto-a-luz-demora', `
Quando você olha pro céu, nada do que você vê está "ao vivo". A luz leva tempo pra chegar, e quanto mais longe, mais atrasada é a imagem.

Hoje, com as distâncias de agora:

🌕 Lua: 1,3 segundo.
☀️ Sol: 8 minutos e pouco.
🔴 Marte: quase 10 minutos.
🟠 Júpiter: uns 42 minutos.
🪐 Saturno: 1 hora e 14 minutos.
🛰️ A sonda Voyager 1, a mais distante: um dia inteiro.

E as estrelas? A mais perto do Sol, Próxima Centauri, mostra como ela era há 4 anos e 3 meses. As estrelas que você vê a olho nu estão, a maioria, a dezenas ou centenas de anos-luz.

Ou seja: olhar pro céu à noite é olhar um álbum de fotos antigas, cada uma tirada numa época diferente. ✨
`);

add('2026-12-01T18:30:00Z', 'texto', '01dez-aniversarios-nos-planetas', `
Quantos aniversários uma pessoa de 30 anos já teria comemorado em cada planeta:

🟠 Mercúrio: 124. Lá o ano dura só 88 dias.
🟡 Vênus: 48. O ano de lá tem 225 dias.
🔴 Marte: 15. Um ano marciano dura quase dois dos nossos.
🟤 Júpiter: 2. A volta dele em torno do Sol leva quase 12 anos.
🪐 Saturno: 1. São 29 anos e meio por volta.
🔵 Urano: nenhum. O ano de lá dura 84 anos.
🔵 Netuno: nenhum, e longe disso: um ano de Netuno leva 165 anos. Desde que ele foi descoberto, em 1846, só deu uma volta completa.

O "ano" é só o tempo que um planeta leva pra dar uma volta no Sol. Quanto mais longe ele está, maior o caminho e mais devagar ele anda.
`);

const FILA = 'publicador/fb-posts/fila.json';
const atual = fs.existsSync(FILA) ? JSON.parse(fs.readFileSync(FILA, 'utf8')) : [];
const novos = P.filter(p => !atual.some(a => a.slug === p.slug));
fs.writeFileSync(FILA, JSON.stringify([...atual, ...novos], null, 2) + '\n');
console.log('adicionados', novos.length, 'total', atual.length + novos.length);
