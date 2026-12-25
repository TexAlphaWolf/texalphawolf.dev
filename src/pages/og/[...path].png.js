// Genera /og/<pagina>.png (1200×630) per le anteprime su LinkedIn, Telegram, ecc.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { ogPages, ogPath } from '../../lib/og.js';

// la build parte sempre dalla cartella del progetto (npm run build)
const ROOT = process.cwd();
const require = createRequire(join(ROOT, 'package.json'));
const font = (pkg, file) => readFileSync(require.resolve(`${pkg}/files/${file}`));
const FONTS = [
  { name: 'Inter', data: font('@fontsource/inter', 'inter-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'Inter', data: font('@fontsource/inter', 'inter-latin-500-normal.woff'), weight: 500, style: 'normal' },
  { name: 'Space Grotesk', data: font('@fontsource/space-grotesk', 'space-grotesk-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'JetBrains Mono', data: font('@fontsource/jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'), weight: 400, style: 'normal' }
];
const LOGO = 'data:image/svg+xml;base64,' + readFileSync(join(ROOT, 'public', 'favicon.svg')).toString('base64');

export async function getStaticPaths() {
  return (await ogPages()).map((p) => ({ params: { path: ogPath(p.route).replace(/^\/og\//, '').replace(/\.png$/, '') }, props: p }));
}

const h = (type, style, children) => ({ type, props: { style, children } });
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);

export async function GET({ props: p }) {
  const titleSize = p.title.length > 40 ? 60 : p.title.length > 22 ? 72 : 96;
  const tags = p.tags?.length ? p.tags : null;
  const body = h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1, padding: '60px 80px 56px' }, [
    h('div', { display: 'flex', alignItems: 'center', gap: 16, fontFamily: 'JetBrains Mono', fontSize: 26 }, [
      { type: 'img', props: { src: LOGO, width: 48, height: 48, style: { borderRadius: 10 } } },
      h('span', { display: 'flex' }, [h('span', {}, 'texalphawolf'), h('span', { color: '#6FD3F7' }, '.dev')])
    ]),
    h('div', { display: 'flex', flexDirection: 'column', gap: 16 }, [
      h('div', { fontFamily: 'JetBrains Mono', fontSize: 24, color: p.color }, cut(p.kicker, 64)),
      h('div', { fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: titleSize, lineHeight: 1.08, letterSpacing: '-0.02em' }, cut(p.title, 80)),
      h('div', { fontSize: 28, lineHeight: 1.4, color: '#A9B5C6', maxWidth: 1000 }, cut(p.sub, tags ? 110 : 150)),
      ...(tags ? [h('div', { display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }, tags.map((t) =>
        h('div', { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 20, color: '#C9D3E0', border: '1px solid #2A3548', borderRadius: 999, padding: '6px 16px' }, t)))] : [])
    ])
  ]);
  const tree = h('div', {
    width: 1200, height: 630, display: 'flex', flexDirection: 'column', color: '#F1F4F9', fontFamily: 'Inter',
    backgroundColor: '#0A0D14',
    backgroundImage: `radial-gradient(circle at 85% 20%, ${p.color}26, transparent 45%), radial-gradient(circle at 0% 100%, #A78BFA1A, transparent 40%)`
  }, [
    body,
    h('div', { height: 8, flexShrink: 0, display: 'flex', backgroundImage: `linear-gradient(90deg, ${p.color}, #A78BFA)` }, [])
  ]);
  const svg = await satori(tree, { width: 1200, height: 630, fonts: FONTS });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
}
