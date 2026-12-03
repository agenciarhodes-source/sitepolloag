// Ilustrações institucionais: teia de recursos integrados e "segundo cérebro" (grafo de conhecimento).
// SVG puro, sem dependências; layout determinístico para o pré-render gerar o mesmo desenho.
import { useMemo, useState } from 'react';

/* ---------- Teia: sua empresa no centro ---------- */
const HUB_ITEMS = [
  'CRM e vendas', 'Financeiro', 'WhatsApp', 'Marketing',
  'ERP e estoque', 'Agenda', 'Planilhas', 'Indicadores',
];

export function CompanyWeb() {
  const W = 760; const H = 620; const cx = W / 2; const cy = H / 2; const RX = 270; const RY = 232;
  const pts = HUB_ITEMS.map((label, i) => {
    const a = (i / HUB_ITEMS.length) * Math.PI * 2 - Math.PI / 2;
    return { label, x: cx + RX * Math.cos(a), y: cy + RY * Math.sin(a) };
  });
  return (
    <figure className="relative" aria-label="Ilustração: a empresa no centro, conectada a CRM, financeiro, atendimento, marketing, ERP, agenda, planilhas e indicadores">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto hidden sm:block" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="cw-core" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#E8893C" /><stop offset="60%" stopColor="#CA6E23" /><stop offset="100%" stopColor="#8C3A11" />
          </radialGradient>
          <radialGradient id="cw-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#CA6E23" stopOpacity=".35" /><stop offset="100%" stopColor="#CA6E23" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="300" fill="url(#cw-glow)" />
        {[120, 190].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#3A231D" strokeDasharray="2 7" />)}
        {/* teia entre vizinhos */}
        {pts.map((p, i) => {
          const q = pts[(i + 1) % pts.length];
          return <line key={`n${i}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#3A231D" strokeWidth="1.2" />;
        })}
        {pts.map((p, i) => {
          const q = pts[(i + 3) % pts.length];
          return <line key={`c${i}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#3A231D" strokeOpacity=".55" />;
        })}
        {/* raios até o centro com fluxo de informação */}
        {pts.map((p, i) => (
          <g key={`r${i}`}>
            <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#A34E1B" strokeOpacity=".7" strokeWidth="1.6" className="cw-flow" style={{ animationDelay: `${-i * 0.35}s` }} />
            <circle r="4.5" fill="#F2B27A" className="cw-dot">
              <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`-${i * 0.3}s`} repeatCount="indefinite" path={`M${p.x},${p.y} L${cx},${cy}`} />
            </circle>
          </g>
        ))}
        {/* recursos */}
        {pts.map((p) => {
          const w = Math.max(120, p.label.length * 11.5 + 46);
          return (
            <g key={p.label} transform={`translate(${p.x},${p.y})`}>
              <rect x={-w / 2} y={-25} width={w} height={50} rx={25} fill="#1E0D0A" stroke="#CA6E23" strokeOpacity=".55" />
              <circle cx={-w / 2 + 20} cy={0} r="5" fill="#9fe0a9" className="cw-live" />
              <text x={9} y={7} textAnchor="middle" fill="#FAF7F4" fontSize="19" fontFamily="Inter, sans-serif" fontWeight="500">{p.label}</text>
            </g>
          );
        })}
        {/* empresa */}
        <circle cx={cx} cy={cy} r="94" fill="url(#cw-core)" className="cw-pulse" style={{ transformOrigin: `${cx}px ${cy}px` }} />
        <circle cx={cx} cy={cy} r="106" fill="none" stroke="#CA6E23" strokeOpacity=".4" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#160907" fontSize="23" fontFamily="Sora, sans-serif" fontWeight="700">Sua empresa</text>
        <text x={cx} y={cy + 24} textAnchor="middle" fill="#2a120c" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="600">tudo conectado</text>
      </svg>
      <div className="sm:hidden flex flex-col items-center gap-5" aria-hidden="true">
        <div className="w-36 h-36 rounded-full grid place-items-center text-center shadow-[0_0_60px_rgba(202,110,35,.45)]" style={{ background: 'radial-gradient(circle at 50% 45%, #E8893C, #CA6E23 60%, #8C3A11)' }}>
          <div><p className="font-sora font-bold text-[#160907] text-lg leading-tight">Sua empresa</p><p className="text-[#2a120c] text-xs font-semibold">tudo conectado</p></div>
        </div>
        <ul className="grid grid-cols-2 gap-2 w-full">
          {HUB_ITEMS.map((l) => (
            <li key={l} className="flex items-center gap-2 bg-[#1E0D0A] border border-[#CA6E23]/40 rounded-full px-3 py-2 text-sm text-brand-text"><span className="w-2 h-2 rounded-full bg-[#9fe0a9] cw-live shrink-0" />{l}</li>
          ))}
        </ul>
      </div>
      <figcaption className="text-brand-subtle text-xs mt-3 text-center">Ilustração. As conexões dependem das ferramentas que a empresa usa e das integrações viáveis.</figcaption>
    </figure>
  );
}

/* ---------- Segundo cérebro: grafo de conhecimento ---------- */
function rng(seed) {
  let a = seed;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const BRAIN_HUBS = [
  { id: 'Clientes', c: '#E8893C' }, { id: 'Vendas', c: '#CA6E23' }, { id: 'Reuniões', c: '#F2B27A' },
  { id: 'Decisões', c: '#FAF7F4' }, { id: 'Processos', c: '#B9ABA4' }, { id: 'Campanhas', c: '#E8893C' },
  { id: 'Financeiro', c: '#F2B27A' }, { id: 'Equipe', c: '#B9ABA4' }, { id: 'Aprendizados', c: '#FAF7F4' },
];
const HUB_LINKS = [
  ['Clientes', 'Vendas'], ['Clientes', 'Reuniões'], ['Reuniões', 'Decisões'], ['Decisões', 'Processos'],
  ['Vendas', 'Campanhas'], ['Vendas', 'Financeiro'], ['Decisões', 'Financeiro'], ['Equipe', 'Processos'],
  ['Aprendizados', 'Decisões'], ['Aprendizados', 'Campanhas'], ['Equipe', 'Reuniões'], ['Clientes', 'Campanhas'],
];

function buildGraph() {
  const r = rng(7);
  const W = 820; const H = 560;
  const nodes = BRAIN_HUBS.map((h) => ({ id: h.id, hub: true, color: h.c, x: W / 2 + (r() - 0.5) * 300, y: H / 2 + (r() - 0.5) * 200, vx: 0, vy: 0 }));
  const links = HUB_LINKS.map(([a, b]) => ({ a, b }));
  let n = 0;
  BRAIN_HUBS.forEach((h, hi) => {
    const count = 5 + Math.floor(r() * 4);
    for (let k = 0; k < count; k += 1) {
      const id = `n${n += 1}`;
      nodes.push({ id, hub: false, color: h.c, group: h.id, x: nodes[hi].x + (r() - 0.5) * 80, y: nodes[hi].y + (r() - 0.5) * 80, vx: 0, vy: 0 });
      links.push({ a: h.id, b: id });
    }
  });
  const small = nodes.filter((x) => !x.hub);
  for (let k = 0; k < 22; k += 1) {
    const a = small[Math.floor(r() * small.length)]; const b = small[Math.floor(r() * small.length)];
    if (a !== b && a.group !== b.group) links.push({ a: a.id, b: b.id, cross: true });
  }
  const byId = Object.fromEntries(nodes.map((x) => [x.id, x]));
  // simulação de forças simples
  for (let it = 0; it < 420; it += 1) {
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const p = nodes[i]; const q = nodes[j];
        let dx = p.x - q.x; let dy = p.y - q.y; let d2 = dx * dx + dy * dy || 0.01;
        const f = (p.hub && q.hub ? 42000 : p.hub || q.hub ? 3000 : 1600) / d2;
        const d = Math.sqrt(d2); dx /= d; dy /= d;
        p.vx += dx * f; p.vy += dy * f; q.vx -= dx * f; q.vy -= dy * f;
      }
    }
    links.forEach((l) => {
      const p = byId[l.a]; const q = byId[l.b];
      const target = l.cross ? 200 : p.hub && q.hub ? 250 : 70;
      const dx = q.x - p.x; const dy = q.y - p.y; const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const k = (d - target) * (l.cross ? 0.004 : 0.02);
      p.vx += (dx / d) * k; p.vy += (dy / d) * k; q.vx -= (dx / d) * k; q.vy -= (dy / d) * k;
    });
    nodes.forEach((p) => {
      p.vx += (W / 2 - p.x) * 0.0015; p.vy += (H / 2 - p.y) * 0.0035;
      p.x += Math.max(-8, Math.min(8, p.vx)); p.y += Math.max(-8, Math.min(8, p.vy));
      p.vx *= 0.6; p.vy *= 0.6;
      p.x = Math.max(70, Math.min(W - 70, p.x)); p.y = Math.max(45, Math.min(H - 25, p.y));
    });
  }
  nodes.forEach((p) => { p.x = Math.round(p.x * 10) / 10; p.y = Math.round(p.y * 10) / 10; });
  return { W, H, nodes, links, byId };
}

export function SecondBrain() {
  const g = useMemo(buildGraph, []);
  const [active, setActive] = useState(null);
  const near = useMemo(() => {
    if (!active) return null;
    const s = new Set([active]);
    g.links.forEach((l) => { if (l.a === active) s.add(l.b); if (l.b === active) s.add(l.a); });
    return s;
  }, [active, g]);
  const on = (id) => !near || near.has(id);
  return (
    <figure className="relative" aria-label="Ilustração do segundo cérebro: informações de clientes, vendas, reuniões, decisões, processos, campanhas, financeiro, equipe e aprendizados conectadas entre si">
      <svg viewBox={`0 0 ${g.W} ${g.H}`} className="w-full h-auto block" role="img" aria-hidden="true" onMouseLeave={() => setActive(null)}>
        {g.links.map((l, i) => {
          const p = g.byId[l.a]; const q = g.byId[l.b];
          const lit = near && near.has(l.a) && near.has(l.b) && (l.a === active || l.b === active);
          return <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={lit ? '#E8893C' : '#6b4a3c'} strokeOpacity={near ? (lit ? 0.95 : 0.08) : l.cross ? 0.22 : 0.42} strokeWidth={lit ? 1.6 : 1} style={{ transition: 'stroke-opacity .25s' }} />;
        })}
        {g.nodes.filter((p) => !p.hub).map((p, i) => (
          <circle key={p.id} cx={p.x} cy={p.y} r={4.2} fill={p.color} fillOpacity={on(p.id) ? 0.85 : 0.12}
            className={i % 7 === 0 ? 'sb-twinkle' : undefined} style={{ animationDelay: `${(i % 11) * 0.4}s`, transition: 'fill-opacity .25s' }}
            onMouseEnter={() => setActive(p.group)} />
        ))}
        {g.nodes.filter((p) => p.hub).map((p) => (
          <g key={p.id} transform={`translate(${p.x},${p.y})`} onMouseEnter={() => setActive(p.id)} onClick={() => setActive(active === p.id ? null : p.id)} style={{ cursor: 'default', opacity: on(p.id) ? 1 : 0.25, transition: 'opacity .25s' }}>
            <circle r={active === p.id ? 14 : 11} fill={p.color} />
            <circle r={19} fill="none" stroke={p.color} strokeOpacity=".35" />
            <text y={-27} textAnchor="middle" fill="#FAF7F4" fontSize="22" fontFamily="Sora, sans-serif" fontWeight="600" paintOrder="stroke" stroke="#120604" strokeWidth="5">{p.id}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
