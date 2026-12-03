import SectionReveal from '@/components/SectionReveal';
import { Section, Heading, CtaButton, GhostLink, FinalCta } from '@/components/v2';
import { METHOD } from '@/content/site';

const CYCLE = [
  { range: 'Dias 1–30', title: 'Diagnóstico e estruturação', desc: 'Linha de base, prioridades e organização das fontes de dados.' },
  { range: 'Dias 31–60', title: 'Ações prioritárias', desc: 'Execução das iniciativas aprovadas, com responsáveis e indicadores.' },
  { range: 'Dias 61–90', title: 'Mensuração e revisão', desc: 'Leitura dos resultados contra a linha de base e ajuste do plano.' },
];

export default function Metodo() {
  return (
    <div data-testid="metodo-page">
      <section className="relative overflow-hidden hero-glow grain pt-32 md:pt-40 pb-20" aria-labelledby="metodo-title">
        <div className="absolute inset-0 diag-stripes opacity-60" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12">
          <SectionReveal instant className="max-w-3xl">
            <p className="text-brand-cta font-semibold text-sm md:text-base mb-4">Como trabalhamos</p>
            <h1 id="metodo-title" className="font-sora text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text leading-[1.06] text-balance">
              Método Pollo 360°: do diagnóstico aos <span className="gradient-text">resultados.</span>
            </h1>
            <p className="text-brand-muted text-lg mt-6 leading-relaxed">
              Seis etapas que se repetem em ciclos. A consultoria é recorrente: cada volta começa com o que aprendemos na anterior e termina com novas prioridades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <CtaButton testId="metodo-cta-hero" />
              <GhostLink to="/consultoria">Conhecer a consultoria</GhostLink>
            </div>
          </SectionReveal>
          <SectionReveal instant className="mt-14">
            <ol className="grid grid-cols-3 md:grid-cols-6 gap-2" aria-label="Etapas do método">
              {METHOD.map((m, i) => (
                <li key={m.title} className="relative">
                  <div className="h-1.5 rounded-full gradient-bg" style={{ opacity: 0.45 + i * 0.11 }} aria-hidden="true" />
                  <p className="mt-3 font-sora font-semibold text-brand-text text-sm">{i + 1}. {m.title}</p>
                </li>
              ))}
            </ol>
          </SectionReveal>
        </div>
      </section>

      <Section tone="alt" labelledBy="etapas">
        <Heading id="etapas" title="O que acontece em cada etapa." text="Objetivo, participação do empresário, entregável e forma de acompanhamento." />
        <ol className="flex flex-col gap-5">
          {METHOD.map((m, i) => (
            <li key={m.title} className="list-none"><SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-[#160907] border border-[#3A231D] rounded-2xl p-6 md:p-7">
                <div className="md:col-span-4">
                  <p className="font-sora text-4xl font-bold gradient-text">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="font-sora text-xl font-semibold text-brand-text mt-2">{m.title}</h3>
                  <p className="text-brand-muted text-sm mt-2 leading-relaxed">{m.desc}</p>
                </div>
                <dl className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 md:border-l md:border-[#3A231D] md:pl-6">
                  <div><dt className="text-xs text-brand-cta font-semibold mb-1">Participação do empresário</dt><dd className="text-sm text-brand-muted leading-relaxed">{m.owner}</dd></div>
                  <div><dt className="text-xs text-brand-cta font-semibold mb-1">Entregável</dt><dd className="text-sm text-brand-muted leading-relaxed">{m.deliverable}</dd></div>
                  <div><dt className="text-xs text-brand-cta font-semibold mb-1">Acompanhamento</dt><dd className="text-sm text-brand-muted leading-relaxed">{m.tracking}</dd></div>
                </dl>
              </div>
            </SectionReveal></li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="ciclo">
        <Heading id="ciclo" title="Um exemplo de primeiro ciclo de 90 dias."
          text="Referência de planejamento, não prazo garantido. O ritmo real depende do tamanho da empresa, dos dados disponíveis e das prioridades definidas." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CYCLE.map((c, i) => (
            <SectionReveal key={c.range} delay={i * 0.08}>
              <div className="h-full bg-brand-surface1 border border-[#3A231D] rounded-2xl p-6">
                <p className="text-brand-cta text-sm font-semibold">{c.range}</p>
                <h3 className="font-sora text-lg font-semibold text-brand-text mt-1 mb-2">{c.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{c.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
        <SectionReveal className="mt-8">
          <p className="text-brand-muted leading-relaxed max-w-3xl">
            Depois do primeiro ciclo, o trabalho continua com revisões periódicas de metas, registro de aprendizados, nova priorização e ajustes. Um plano de 90 dias organiza o esforço; ele não garante que as metas econômicas sejam atingidas.
          </p>
        </SectionReveal>
      </Section>

      <FinalCta />
    </div>
  );
}
