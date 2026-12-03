import SectionReveal from '@/components/SectionReveal';
import ContactForm from '@/components/ContactForm';
import { Mail, MessageSquare, MapPin } from 'lucide-react';
import { SITE, whatsappLink } from '@/seo/config';

const NEXT = [
  'Uma conversa para entender a empresa, seus objetivos e prioridades',
  'Avaliação do escopo adequado ao seu momento',
  'Proposta comercial apresentada depois dessa avaliação',
];

export default function Contato() {
  return (
    <div data-testid="contato-page">
      <section className="relative overflow-hidden hero-glow grain pt-32 md:pt-40 pb-24" aria-labelledby="contato-title">
        <div className="absolute inset-0 diag-stripes opacity-60" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <SectionReveal instant>
            <p className="text-brand-cta font-semibold text-sm md:text-base mb-4">Contato</p>
            <h1 id="contato-title" className="font-sora text-4xl md:text-5xl font-bold text-brand-text leading-[1.06] text-balance">
              Vamos entender onde sua empresa pode <span className="gradient-text">crescer melhor?</span>
            </h1>
            <p className="text-brand-muted text-lg mt-6 leading-relaxed">
              Conte um pouco sobre a sua empresa e o principal desafio de hoje. Com isso, a primeira conversa já começa pelo que importa.
            </p>

            <div className="mt-10 bg-[#160907]/85 border border-[#3A231D] rounded-2xl p-6">
              <p className="font-sora font-semibold text-brand-text mb-3">Como funciona</p>
              <ol className="space-y-2">
                {NEXT.map((t, i) => (
                  <li key={t} className="flex items-start gap-3 text-brand-muted text-sm"><span className="font-sora font-bold text-brand-cta">{i + 1}</span>{t}</li>
                ))}
              </ol>
            </div>

            <div className="space-y-4 mt-8 text-sm text-brand-muted">
              <a href={whatsappLink('Olá! Quero agendar uma conversa estratégica com a Pollo.ag.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-cta transition-colors">
                <MessageSquare size={18} className="text-brand-cta" aria-hidden="true" /> WhatsApp {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-brand-cta transition-colors">
                <Mail size={18} className="text-brand-cta" aria-hidden="true" /> {SITE.email}
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-cta shrink-0" aria-hidden="true" />
                <address className="not-italic leading-relaxed">{SITE.street} · Caixa Postal {SITE.poBox}<br />{SITE.city} – {SITE.region} · Atendimento em todo o Brasil</address>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal instant>
            <div className="bg-brand-surface1 border border-[#3A231D] rounded-2xl p-6 md:p-8">
              <h2 className="font-sora text-xl font-semibold text-brand-text mb-6">Agendar conversa estratégica</h2>
              <ContactForm source="contato" />
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
