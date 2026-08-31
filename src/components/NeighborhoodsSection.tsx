import React, { useState, useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { NEIGHBORHOODS } from '../data/metaData';

interface NeighborhoodsSectionProps {
  onOpenWhatsAppWithContext: (message: string) => void;
}

export const NeighborhoodsSection: React.FC<NeighborhoodsSectionProps> = ({
  onOpenWhatsAppWithContext,
}) => {
  // Track active slide index for neighborhoods that have multiple condominiums
  const [activeSlideIndex, setActiveSlideIndex] = useState<{ [key: string]: number }>({
    mangabeira: 0,
    'bairro-sim': 0,
    papagaio: 0,
  });

  // Preload all condominium and neighborhood images into memory immediately on mount
  useEffect(() => {
    NEIGHBORHOODS.forEach((hood) => {
      if (hood.image) {
        const img = new Image();
        img.src = hood.image;
      }
      if (hood.condominiums) {
        hood.condominiums.forEach((condo) => {
          if (condo.image) {
            const img = new Image();
            img.src = condo.image;
          }
        });
      }
    });
  }, []);

  const handlePrevSlide = (hoodId: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => ({
      ...prev,
      [hoodId]: ((prev[hoodId] || 0) - 1 + total) % total,
    }));
  };

  const handleNextSlide = (hoodId: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => ({
      ...prev,
      [hoodId]: ((prev[hoodId] || 0) + 1) % total,
    }));
  };

  return (
    <section id="bairros" className="py-20 bg-gradient-to-b from-slate-50 via-white to-blue-50/30 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-sans">
            Principais Regiões & Condomínios em Feira de Santana
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Conheça os melhores vetores de expansão, lançamentos e condomínios fechados para morar ou investir com segurança e assessoria da Meta Imobiliária (CRECI J - 3158).
          </p>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {NEIGHBORHOODS.map((hood) => {
            const condos = hood.condominiums || [];
            const hasMultipleCondos = condos.length > 1;
            const currentIdx = activeSlideIndex[hood.id] || 0;
            const activeCondo = condos[currentIdx] || null;

            const displayTitle = activeCondo?.name || hood.name;
            const ctaMessage =
              activeCondo?.ctaMessage ||
              `Olá, equipe Meta Imobiliária! Gostaria de consultar opções de imóveis no *${hood.name}* em Feira de Santana - BA.`;
            const buttonText = activeCondo && hasMultipleCondos
              ? `CONSULTAR ${activeCondo.name.toUpperCase()}`
              : `CONSULTAR ${hood.name.toUpperCase()}`;

            return (
              <div
                key={hood.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-blue-400 transition-all shadow-md hover:shadow-xl group"
              >
                <div>
                  {/* Image Banner / Pre-rendered Stacked Carousel */}
                  <div className="relative h-64 overflow-hidden bg-slate-950">
                    {hasMultipleCondos ? (
                      condos.map((condo, idx) => (
                        <div
                          key={condo.id}
                          className={`absolute inset-0 transition-opacity duration-200 ease-in-out ${
                            idx === currentIdx
                              ? 'opacity-100 z-0'
                              : 'opacity-0 pointer-events-none -z-10'
                          }`}
                        >
                          <img
                            src={condo.image}
                            alt={condo.name}
                            loading="eager"
                            decoding="sync"
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover transition-transform duration-500 ${condo.imageClassName || 'group-hover:scale-105'}`}
                            style={condo.imageStyle}
                          />
                        </div>
                      ))
                    ) : (
                      <img
                        src={hood.image}
                        alt={hood.name}
                        loading="eager"
                        decoding="sync"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none z-[1]"></div>

                    {/* Carousel Nav Arrows if multiple condos */}
                    {hasMultipleCondos && (
                      <div className="relative z-10">
                        <button
                          onClick={(e) => handlePrevSlide(hood.id, condos.length, e)}
                          className="absolute top-3 left-3 w-9 h-9 rounded-full bg-slate-950/75 hover:bg-blue-700 text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
                          aria-label="Condomínio anterior"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={(e) => handleNextSlide(hood.id, condos.length, e)}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-950/75 hover:bg-blue-700 text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
                          aria-label="Próximo condomínio"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    )}

                    {/* Title & Carousel Indicators Bottom */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white gap-2 z-10 pointer-events-none">
                      <div className="min-w-0 pr-2">
                        <h3 className="text-xl sm:text-2xl font-black text-white drop-shadow-md leading-tight truncate">
                          {displayTitle}
                        </h3>
                      </div>

                      {hasMultipleCondos && (
                        <div className="flex items-center gap-1.5 shrink-0 pb-1 pointer-events-auto">
                          {condos.map((_, dotIdx) => (
                            <button
                              key={dotIdx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlideIndex((prev) => ({ ...prev, [hood.id]: dotIdx }));
                              }}
                              className={`h-2 rounded-full transition-all cursor-pointer ${
                                dotIdx === currentIdx
                                  ? 'w-6 bg-amber-400'
                                  : 'w-2 bg-white/50 hover:bg-white/90'
                              }`}
                              aria-label={`Slide ${dotIdx + 1}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-2xl font-black text-slate-900 tracking-tight">
                          {hood.name}
                        </h4>
                      </div>
                      
                      {/* Interactive Condominium Tabs if multiple */}
                      {hasMultipleCondos && (
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-slate-100">
                          {condos.map((c, idx) => (
                            <button
                              key={c.id}
                              onClick={() =>
                                setActiveSlideIndex((prev) => ({ ...prev, [hood.id]: idx }))
                              }
                              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                                idx === currentIdx
                                  ? 'bg-blue-700 text-white shadow-sm'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {c.name.replace('Residencial ', '')}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {hood.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Destaques da região:
                      </div>
                      {hood.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-800 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onOpenWhatsAppWithContext(ctaMessage)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-700/20 transition-all cursor-pointer group-hover:scale-[1.01]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-blue-700 shrink-0" />
                    <span className="truncate">{buttonText}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 ml-0.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* City Highlight Callout Banner */}
        <div className="mt-14 p-8 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-blue-800">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-blue-300 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
              <span>Procura em outro bairro de Feira de Santana?</span>
            </span>
            <h3 className="text-xl font-black text-white">
              Atendemos 100% de Feira de Santana - BA
            </h3>
            <p className="text-xs text-blue-100 max-w-xl">
              Fale com nossos consultores para buscar imóveis no bairro de sua preferência ou agendar uma avaliação gratuita do seu patrimônio.
            </p>
          </div>

          <button
            onClick={() =>
              onOpenWhatsAppWithContext(
                'Olá! Gostaria de consultar imóveis em um bairro específico de Feira de Santana com a equipe da Meta Imobiliária.'
              )
            }
            className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-blue-900 font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-lg transition-all shrink-0 cursor-pointer"
          >
            Falar no WhatsApp com Consultor
          </button>
        </div>

      </div>
    </section>
  );
};

