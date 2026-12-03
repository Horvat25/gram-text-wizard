// direitos-facebook.mjs — SÓ LEITURA. Confere, Reel por Reel da Página, se o Facebook achou música de
// terceiros (reivindicação de direitos autorais). Criado em 03/12/2026 depois de um aviso no Reel do
// "ponto fraco do escudo" (trilha dark-some-amount-of-evil). Saída: publicador/direitos-facebook.json
// (só id do vídeo, slug e status; nada de nome de pessoa).
import fs from 'node:fs';

const FB_PAGE_ID = process.env.FB_PAGE_ID || '962589380261249';
const IG_TOKEN = process.env.IG_TOKEN;
const API = 'https://graph.facebook.com/v21.0';

async function get(caminho, params, token) {
  const u = new URL(API + caminho);
  for (const [k, v] of Object.entries(params || {})) u.searchParams.set(k, v);
  u.searchParams.set('access_token', token);
  const r = await fetch(u);
  return r.json();
}

const t = await get('/' + FB_PAGE_ID, { fields: 'access_token' }, IG_TOKEN);
if (!t.access_token) { console.error('sem token da Página: ' + JSON.stringify(t.error || t).slice(0, 160)); process.exit(1); }
const TOKEN = t.access_token;

const fila = JSON.parse(fs.readFileSync('publicador/fila.json', 'utf8'));
const reels = (fila.itens || fila).filter(x => x.id_facebook && x.tipo === 'reels');

const saida = [];
for (const x of reels) {
  const r = await get('/' + x.id_facebook, { fields: 'copyright_check_information' }, TOKEN);
  const info = r.copyright_check_information || null;
  saida.push({
    id_facebook: x.id_facebook, slug: x.slug, publicado_em: x.publicado_em || null,
    status: info?.status?.status || (r.error ? 'erro' : 'sem_info'),
    achou_terceiros: info?.status?.matches_found ?? null,
    donos: (info?.copyright_matches || []).map(m => m.content_title || m.owner_copyright_policy?.name || '').filter(Boolean).slice(0, 5),
    erro: r.error ? String(r.error.message).slice(0, 120) : undefined,
  });
}
const resumo = {
  gerado_em: new Date().toISOString(),
  reels: saida.length,
  com_reivindicacao: saida.filter(s => s.achou_terceiros === true).length,
  sem_reivindicacao: saida.filter(s => s.achou_terceiros === false).length,
  sem_info: saida.filter(s => s.achou_terceiros === null).length,
};
fs.writeFileSync('publicador/direitos-facebook.json', JSON.stringify({ ...resumo, itens: saida }, null, 1) + '\n');
console.log(JSON.stringify(resumo));
const exemplo = saida.find(s => s.erro); if (exemplo) console.log('exemplo de erro:', exemplo.erro);
