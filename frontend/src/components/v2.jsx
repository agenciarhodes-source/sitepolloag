// Componentes compartilhados das páginas institucionais v2 (Home, Consultoria, Flip OS, Método…).
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SectionReveal from '@/components/SectionReveal';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CTA_URL } from '@/seo/config';
import {
  CTA_LABEL, STATUS, ARCHITECTURE, MISSION_GOAL, MISSION_STEPS, MISSION_CADENCE,
  METRICS_EXAMPLE, FAQ,
} from '@/content/site';

export function Section({ id, tone = 'base', className = '', children, labelledBy }) {
  const bg = tone === 'alt' ? 'bg-brand-surface1' : tone === 'deep' ? 'bg-[#0F0504]' : '';
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative py-20 md:py-28 ${bg} ${className}`}>
      <div className="relative max-w-7xl mx-auto px-6 md:px-12">{children}</div>
    </section>
  );
}

export function Heading({ id, kicker, title, text, center = false, as: As = 'h2' }) {
  return (
    <SectionReveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-12`}>
      {kicker && <p className="text-brand-cta font-semibold text-sm mb-3">{kicker}</p>}
      <As id={id} className="font-sora text-3xl md:text-4xl font-semibold text-brand-text leading-tight text-balance">{title}</As>
      {text && <p className="text-brand-muted text-base md:text-lg mt-4 leading-relaxed">{text}</p>}
    </SectionReveal>
  );
}

export function CtaButton({ label = CTA_LABEL, testId, className = '' }) {
  return (
    <a href={CTA_URL} target="_blank" rel="noopener noreferrer" data-testid={testId} data-cta={testId}
      className={`inline-flex items-center justify-center gap-2 bg-brand-cta text-white font-semibold px-7 py-4 rounded-full hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8893C] transition-all duration-300 shadow-[0_0_30px_rgba(202,110,35,0.3)] text-base ${className}`}>
      {label} <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}

export function GhostLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`inline-flex items-center justify-center gap-2 border border-[#3A231D] text-brand-muted hover:bg-[#3A231D]/30 hover:text-brand-text font-medium px-7 py-4 rounded-full transition-all duration-300 text-base ${className}`}>
      {children}
    </Link>
  );
}

export function TextLink({ to, children }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 text-brand-cta font-medium text-sm hover:underline">
      {children} <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}

export function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.futuro;
  const tone = {
    ok: 'bg-[#1d3b23] text-[#9fe0a9] border-[#2f5f38]',
    mid: 'bg-[#3a2410] text-[#f2b27a] border-[#6a4220]',
    low: 'bg-[#24110E] text-brand-subtle border-[#3A231D]',
  }[s.tone];
  return <span className={`inline-flex items-center whitespace-nowrap text-xs font-medium px-2.5 py-1 rounded-full border ${tone}`}>{s.label}</span>;
}

// Diagrama conceitual em HTML: o texto é lido por buscadores e leitores de tela.
export function ArchitectureDiagram({ compact = false }) {
  const items = compact ? ARCHITECTURE.filter((l) => ['owner', 'service', 'core', 'data', 'result'].includes(l.kind) && l.name !== 'Pollo CEO') : ARCHITECTURE;
  const style = {
    owner: 'border-[#E8893C]/60 bg-[#2a120c]',
    service: 'border-[#CA6E23] bg-[#CA6E23]/15',
    core: 'border-[#A34E1B] bg-[#1E0D0A]',
    areas: 'border-[#3A231D] bg-[#160907]',
    data: 'border-[#3A231D] bg-[#160907]',
    result: 'border-[#CA6E23]/70 bg-gradient-to-r from-[#8C3A11]/40 to-[#CA6E23]/30',
  };
  return (
    <figure className="relative" aria-label="Arquitetura conceitual: do empresário aos resultados">
      <ol className="flex flex-col items-stretch">
        {items.map((l, i) => (
          <li key={l.name} className="flex flex-col items-center">
            <div className={`w-full rounded-xl border px-4 py-3 text-center ${style[l.kind]}`}>
              <p className="font-sora font-semibold text-brand-text text-sm md:text-base">{l.name}</p>
              <p className="text-brand-subtle text-xs md:text-[13px] mt-0.5 leading-snug">{l.sub}</p>
            </div>
            {i < items.length - 1 && <span aria-hidden="true" className="block w-px h-4 bg-gradient-to-b from-[#CA6E23] to-[#3A231D]" />}
          </li>
        ))}
      </ol>
      <figcaption className="text-brand-subtle text-xs mt-4 leading-relaxed">
        Arquitetura conceitual. Nem todos os componentes estão em produção. A governança é transversal: os agentes só acessam conhecimento autorizado, e as integrações alimentam o sistema sem exigir a troca de toda a tecnologia da empresa.
      </figcaption>
    </figure>
  );
}

export function MissionDemo() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2 bg-[#160907] border border-[#3A231D] rounded-2xl p-6 flex flex-col gap-4">
        <p className="text-xs text-brand-subtle">Demonstração conceitual · dados hipotéticos</p>
        <div className="self-end max-w-[92%] bg-[#24110E] border border-[#3A231D] rounded-2xl rounded-br-sm px-4 py-3">
          <p className="text-xs text-brand-subtle mb-1">Empresário</p>
          <p className="text-brand-text text-sm leading-relaxed">{MISSION_GOAL}</p>
        </div>
        <div className="max-w-[92%] bg-[#CA6E23]/12 border border-[#CA6E23]/40 rounded-2xl rounded-bl-sm px-4 py-3">
          <p className="text-xs text-brand-cta mb-1">Pollo CEO</p>
          <p className="text-brand-muted text-sm leading-relaxed">Antes de propor qualquer ação, vou entender onde a empresa está hoje, consultar o que já sabemos sobre o negócio e reunir as áreas envolvidas. O plano ao lado depende da sua aprovação.</p>
        </div>
        <div className="mt-auto pt-4 border-t border-[#3A231D]">
          <p className="text-xs text-brand-subtle mb-2">A missão continua mesmo sem uma conversa aberta:</p>
          <ul className="flex flex-wrap gap-2">
            {MISSION_CADENCE.map((c) => <li key={c} className="text-xs text-brand-muted bg-[#24110E] border border-[#3A231D] rounded-full px-3 py-1">{c}</li>)}
          </ul>
        </div>
      </div>
      <div className="lg:col-span-3 bg-brand-surface1 border border-[#3A231D] rounded-2xl p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <p className="font-sora font-semibold text-brand-text">Plano de missão</p>
          <p className="text-xs text-brand-subtle">Meta hipotética, não é previsão nem promessa</p>
        </div>
        <ol className="relative flex flex-col gap-4">
          {MISSION_STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 items-start">
              <span className={`w-8 h-8 rounded-full grid place-items-center text-xs font-sora font-bold ${i === 4 ? 'bg-[#E8893C] text-[#160907]' : 'border border-[#CA6E23] text-brand-cta'}`}>{i + 1}</span>
              <div>
                <p className="text-brand-text text-sm font-semibold">{s.title}{i === 4 && <span className="ml-2 text-[11px] font-medium text-[#E8893C]">aprovação do empresário</span>}</p>
                <p className="text-brand-subtle text-sm leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function MetricsExample() {
  const max = 100;
  return (
    <div className="bg-[#160907] border border-[#3A231D] rounded-2xl p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <p className="font-sora font-semibold text-brand-text">Exemplo hipotético, em R$ mil por mês</p>
        <div className="flex gap-4 text-xs text-brand-subtle">
          <span className="inline-flex items-center gap-1.5"><i className="w-3 h-3 rounded-sm bg-[#6b5a52] inline-block" />Antes</span>
          <span className="inline-flex items-center gap-1.5"><i className="w-3 h-3 rounded-sm bg-[#CA6E23] inline-block" />Depois</span>
        </div>
      </div>
      <div className="flex flex-col gap-5" role="img" aria-label="Faturamento de 100 para 25 mil reais, despesas de 70 para 15 mil, lucro líquido de 30 para 10 mil. Margem líquida de 30% para 40%.">
        {METRICS_EXAMPLE.map((m) => (
          <div key={m.label}>
            <p className="text-sm text-brand-muted mb-1.5">{m.label}</p>
            {[['before', 'Antes', 'bg-[#6b5a52]'], ['after', 'Depois', 'bg-[#CA6E23]']].map(([k, lab, c]) => (
              <div key={k} className="flex items-center gap-3 mb-1">
                <div className="flex-1 h-4 bg-[#24110E] rounded-sm overflow-hidden"><div className={`h-full ${c} rounded-sm`} style={{ width: `${(m[k] / max) * 100}%` }} /></div>
                <span className="w-24 text-right text-sm tabular-nums text-brand-text whitespace-nowrap">R$ {m[k]} mil</span>
              </div>
            ))}
          </div>
        ))}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#3A231D]">
          <div><p className="text-xs text-brand-subtle">Margem líquida</p><p className="font-sora text-xl text-brand-text tabular-nums">30% → <span className="text-brand-cta">40%</span></p></div>
          <div><p className="text-xs text-brand-subtle">Lucro líquido</p><p className="font-sora text-xl text-brand-text tabular-nums">R$ 30 mil → <span className="text-[#f28b6b]">R$ 10 mil</span></p></div>
        </div>
      </div>
      <p className="text-brand-muted text-sm mt-5 leading-relaxed">A margem subiu 10 pontos percentuais, mas o lucro caiu R$ 20 mil. Reduzir custos não é o mesmo que prosperar.</p>
      <p className="text-brand-subtle text-xs mt-2">Números ilustrativos. Não representam um cliente nem um resultado obtido.</p>
    </div>
  );
}

export function FaqList({ items = FAQ }) {
  return (
    <Accordion type="single" collapsible className="space-y-3">
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} data-testid={`faq-item-${i}`}
          className="bg-[#1E0D0A] border border-[#3A231D] rounded-xl px-6 py-1 hover:border-[#CA6E23]/40 transition-colors">
          <AccordionTrigger className="font-sora font-medium text-brand-text text-left hover:no-underline py-4">{item.q}</AccordionTrigger>
          <AccordionContent className="text-brand-muted text-sm leading-relaxed pb-4">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function CheckList({ items, className = '' }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-brand-muted text-sm md:text-base">
          <Check size={18} className="text-brand-cta mt-0.5 shrink-0" aria-hidden="true" /> <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function FinalCta({ title = 'Vamos entender onde sua empresa pode crescer melhor?', text = 'Converse com a Pollo.ag sobre seus objetivos, desafios e oportunidades. Vamos avaliar como nossa abordagem pode contribuir para o desempenho do seu negócio.', label }) {
  return (
    <section className="relative py-24 overflow-hidden grain" aria-labelledby="final-cta">
      <div className="absolute inset-0 gradient-bg opacity-[0.14]" aria-hidden="true" />
      <div className="absolute inset-0 diag-stripes" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 h-px gradient-bg opacity-60" aria-hidden="true" />
      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
        <SectionReveal>
          <h2 id="final-cta" className="font-sora text-3xl md:text-5xl font-bold text-brand-text leading-tight text-balance">{title}</h2>
          <p className="text-brand-muted text-base md:text-lg mt-4 max-w-2xl mx-auto">{text}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <CtaButton testId="cta-final" label={label} />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
