import React from 'react';
import { Building2, Home, TrendingUp, KeyRound, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/metaData';

interface ServicesSectionProps {
  onOpenWhatsAppWithContext: (text: string) => void;
  onOpenValuation: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenWhatsAppWithContext,
  onOpenValuation,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-6 h-6 text-blue-600" />;
      case 'Home':
        return <Home className="w-6 h-6 text-blue-600" />;
      case 'KeyRound':
        return <KeyRound className="w-6 h-6 text-blue-600" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-blue-600" />;
      default:
        return <Building2 className="w-6 h-6 text-blue-600" />;
    }
  };

  const handleCardAction = (serviceId: string, title: string) => {
    if (serviceId === 'divulgue-aqui') {
      onOpenValuation();
    } else if (serviceId === 'imoveis-planta') {
      onOpenWhatsAppWithContext(
        'Olá, Meta Imobiliária! Gostaria de receber o catálogo de *Imóveis na planta* e lançamentos em Feira de Santana.'
      );
    } else if (serviceId === 'imoveis-prontos') {
      onOpenWhatsAppWithContext(
        'Olá, Meta Imobiliária! Gostaria de consultar opções de imóveis *Prontos para morar* em Feira de Santana.'
      );
    } else if (serviceId === 'aluguel') {
      onOpenWhatsAppWithContext(
        'Olá, Meta Imobiliária! Gostaria de consultar as *Opções de aluguel* residencial e comercial em Feira de Santana.'
      );
    } else {
      onOpenWhatsAppWithContext(
        `Olá! Gostaria de atendimento sobre: *${title}* com a Meta Imobiliária.`
      );
    }
  };

  return (
    <section id="servicos" className="py-20 lg:py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-sans">
            O que fazemos por você em Feira de Santana
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            Seja para comprar seu imóvel na planta, encontrar uma opção pronta para morar, alugar com facilidade ou anunciar seu patrimônio pelo valor justo de mercado, oferecemos assessoria completa em cada etapa.
          </p>
        </div>

        {/* Services 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SERVICES.map((service) => {
            const isHighlightBorder = service.id === 'divulgue-aqui';
            const isBlueTitle = service.id === 'divulgue-aqui';
            const isSolidButton = service.id === 'divulgue-aqui';

            return (
              <div
                key={service.id}
                className={`bg-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                  isHighlightBorder
                    ? 'border-2 border-blue-500 shadow-md shadow-blue-500/5'
                    : 'border border-slate-200/90 shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  {/* Top Row: Icon + Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-13 h-13 rounded-2xl bg-blue-50/90 border border-blue-100 flex items-center justify-center">
                      {getIcon(service.iconName)}
                    </div>
                    {service.badge && (
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-100/70 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-2xl font-bold tracking-tight mt-6 mb-6 ${
                      isBlueTitle ? 'text-blue-600' : 'text-slate-900'
                    }`}
                  >
                    {service.title}
                  </h3>

                  {/* Bullet Highlights */}
                  {service.highlights && (
                    <div className="space-y-3.5">
                      {service.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Action Button */}
                <div className="pt-8">
                  {isSolidButton ? (
                    <button
                      onClick={() => handleCardAction(service.id, service.title)}
                      className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20 cursor-pointer"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleCardAction(service.id, service.title)}
                      className="w-full py-3.5 px-4 rounded-xl bg-blue-50 hover:bg-blue-100/90 text-blue-700 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-blue-200/80 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-blue-700 text-blue-700" />
                      <span>{service.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};



