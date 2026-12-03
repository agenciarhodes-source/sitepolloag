// Componentes compartilhados das páginas institucionais v2 (Home, Consultoria, Flip OS, Método…).
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SectionReveal from '@/components/SectionReveal';
import { CompanyWeb, SecondBrain } from '@/components/Visuals';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CTA_URL } from '@/seo/config';
import {
  CTA_LABEL, MISSION_GOAL, MISSION_STEPS, MISSION_CADENCE, FAQ,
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
          <p className="text-xs text-brand-cta mb-1">Flip OS</p>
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

export function ConnectedSection() {
  return (
    <Section tone="deep" labelledBy="conectada" className="grain overflow-hidden">
      <Heading id="conectada" center title="Sua empresa no centro, com tudo conectado."
        text="Vendas, atendimento, financeiro, marketing e operação reunidos em uma visão só. A informação circula entre as áreas em tempo real, conforme as ferramentas que a empresa já usa e as integrações disponíveis." />
      <SectionReveal className="max-w-3xl mx-auto"><CompanyWeb /></SectionReveal>
    </Section>
  );
}

export function SecondBrainSection({ tone = 'base' }) {
  return (
    <Section tone={tone} labelledBy="segundo-cerebro" className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <SectionReveal>
            <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border bg-[#3a2410] text-[#f2b27a] border-[#6a4220] mb-4">Em desenvolvimento</span>
          </SectionReveal>
          <Heading id="segundo-cerebro" title="O segundo cérebro da sua empresa."
            text="Cada cliente, reunião, decisão, campanha e resultado vira conhecimento conectado. Em vez de arquivos soltos e conversas que se perdem, a empresa passa a enxergar como as informações se relacionam e o que aprendeu ao longo do tempo." />
          <SectionReveal>
            <CheckList items={[
              'Entender por que um resultado aconteceu, não só o número',
              'Recuperar o histórico de um cliente ou de uma decisão em segundos',
              'Preservar o que a empresa aprendeu, mesmo quando pessoas mudam',
            ]} />
            <p className="text-brand-subtle text-xs mt-6">Ilustração de um recurso que estamos construindo. Passe o mouse ou toque nos temas para ver as conexões.</p>
          </SectionReveal>
        </div>
        <SectionReveal delay={0.1} className="lg:col-span-7">
          <div className="relative rounded-3xl border border-[#3A231D] bg-[#0F0504] p-3 md:p-5 shadow-[0_30px_80px_rgba(0,0,0,.45)]">
            <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 45%, rgba(202,110,35,.14), transparent 60%)' }} aria-hidden="true" />
            <SecondBrain />
          </div>
        </SectionReveal>
      </div>
    </Section>
  );
}
