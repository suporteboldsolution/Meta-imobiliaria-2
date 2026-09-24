import { InstagramPost, NeighborhoodInfo, ServiceItem, Testimonial } from '../types';
import simImg from '../assets/images/house_sim_bairro_1786454941893.jpg';
import mangabeiraImg from '../assets/images/house_mangabeira_1786454955078.jpg';
import centroImg from '../assets/images/house_centro_1786454968418.jpg';
import tombaImg from '../assets/images/house_tomba_1786454979638.jpg';
import acquaVentureImg from '../assets/images/acqua_venture_europa2_1788177265613.jpg';
import valeRubiImg from '../assets/images/vale_do_rubi_portaria_1788177283946.jpg';
import portalEsmeraldasImg from '../assets/images/portal_esmeraldas_1788177307825.jpg';
import verdeAgataImg from '../assets/images/verde_agata_1788177329089.jpg';
import hortoMaderoImg from '../assets/images/Horto Madero.jpg';
import reservaLeblonImg from '../assets/images/Reserva Leblon.jpg';
import reservaNoronhaImg from '../assets/images/Reserva Noronha.jpg';
import reservaPatiImg from '../assets/images/Reserva Pati.jpg';
import uniqSossegoImg from '../assets/images/Uniq Sossego.jpg';
import acquaVentureAmericaImg from '../assets/images/Acqua Venture America.jpg';
import atlanticResidencePark2Img from '../assets/images/Atlantic Residence Park2.jpg';
import linkArtemiaImg from '../assets/images/Link Artemia.jpg';
import amorasResidenceImg from '../assets/images/Amoras Residence.jpg';
import asterResidenceImg from '../assets/images/Aster Residence.jpg';
import blendPapagaioImg from '../assets/images/Blend Papagaio.jpg';
import monJardimImg from '../assets/images/Mon Jardim.jpg';
import residencialJardinsImg from '../assets/images/Residencial Jardins.jpg';
import sandaloResidenceImg from '../assets/images/Sandalo Residence.jpg';
import smartPapagaioImg from '../assets/images/Smart Papagaio.jpg';

export const STORE_INFO = {
  name: 'Meta Imobiliária',
  fullName: 'Meta Imobiliária LTDA',
  slogan: 'Mais que imóveis, realizamos sonhos e construímos futuros.',
  address: 'Av. Francisco Fraga Maia, 5150 - Centro',
  city: 'Feira de Santana',
  state: 'BA',
  zipCode: '44056-232',
  phone: '(75) 99915-3663',
  whatsappNumber: '5575999153663',
  email: 'contato@ametaimobiliaria.com.br',
  instagramHandle: '@ametaimobiliaria',
  instagramUrl: 'https://www.instagram.com/ametaimobiliaria/',
  creci: 'CRECI J - 3158',
  cnpj: '61.020.229/0001-82',
  openingHours: 'Segunda a Sexta: 08:00 às 18:00 | Sábado: 08:00 às 13:00',
  googleMapsUrl: 'https://www.google.com/maps/place/META+IMOBILI%C3%81RIA/@-12.2222405,-38.9542826,1117m/data=!3m2!1e3!4b1!4m6!3m5!1s0x714392faaa9b907:0x2cd2e7e1bd49f6ad!8m2!3d-12.2222405!4d-38.9517077!16s%2Fg%2F11xgf8fw57?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D',
};

// Posts baseados nas publicações reais da @ametaimobiliaria
export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'post-1',
    type: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
    caption: '💙 Feliz Dia dos Pais! Na Meta Imobiliária, entendemos que mais do que imóveis, realizamos sonhos e construímos futuros para toda a família. Transparência, compromisso e realização em Feira de Santana - BA.',
    likes: 342,
    comments: 28,
    date: 'Publicado recentemente',
    category: 'Atendimento',
    permalink: 'https://www.instagram.com/ametaimobiliaria/',
  },
  {
    id: 'post-2',
    type: 'video',
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=80',
    caption: '🔑 "A visão de quem não tem medo de 420 parcelas... Um dia as parcelas acabam e o imóvel próprio fica para a vida toda!" Conquiste sua independência financeira com apoio dos nossos corretores qualificados.',
    likes: 512,
    comments: 41,
    date: 'Há 3 dias',
    category: 'Lançamento',
    permalink: 'https://www.instagram.com/ametaimobiliaria/',
  },
  {
    id: 'post-3',
    type: 'carousel',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    caption: '🎉 Momento inesquecível da entrega de chaves! Ver a alegria de nossos clientes em Feira de Santana ao realizar o sonho da casa própria é o que movimenta a equipe Meta Imobiliária (CRECI J - 3158).',
    likes: 428,
    comments: 35,
    date: 'Há 5 dias',
    category: 'Atendimento',
    permalink: 'https://www.instagram.com/ametaimobiliaria/',
  },
  {
    id: 'post-4',
    type: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
    caption: '🏡 Imóveis na Planta ou Prontos para Morar em Feira de Santana? Na Meta Imobiliária orientamos você na escolha que melhor se encaixa no seu orçamento e planejamento familiar.',
    likes: 620,
    comments: 54,
    date: 'Há 1 semana',
    category: 'Investimento',
    permalink: 'https://www.instagram.com/ametaimobiliaria/',
  },
  {
    id: 'post-5',
    type: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    caption: '📋 Quer vender ou avaliar seu imóvel em Feira de Santana? A Meta Imobiliária conta com corretores qualificados para avaliar seu bem com precisão e acelerar sua negociação.',
    likes: 289,
    comments: 19,
    date: 'Há 2 semanas',
    category: 'Arquitetura',
    permalink: 'https://www.instagram.com/ametaimobiliaria/',
  },
  {
    id: 'post-6',
    type: 'carousel',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    caption: '✨ Condomínio fechado, segurança 24h e área de lazer completa em Feira de Santana. Entre em contato conosco via WhatsApp e descubra o formato ideal para seu projeto de vida!',
    likes: 395,
    comments: 23,
    date: 'Há 2 semanas',
    category: 'Lançamento',
    permalink: 'https://www.instagram.com/ametaimobiliaria/',
  },
];

export const NEIGHBORHOODS: NeighborhoodInfo[] = [
  {
    id: 'mangabeira',
    name: 'Mangabeira',
    city: 'Feira de Santana - BA',
    tagline: '4 Condomínios em Destaque',
    description: 'Bairro planejado em grande expansão em Feira de Santana. Conheça os 4 condomínios em destaque com portaria eletrônica inteligente, entrada facilitada no boleto e condições especiais Caixa.',
    highlights: [
      'Acqua Venture Europa 2 (Portaria Imponente e Parque Aquático de 2.800m²)',
      'Residencial Vale do Rubi (Portaria Eletrônica, Único com Elevador e Energia Solar)',
      'Portal das Esmeraldas (Portaria Eletrônica e Unidades com Varanda e Quintal)',
      'Residencial Verde Ágata (Portaria Remota, Sustentabilidade e Ciclovia)',
    ],
    image: acquaVentureImg,
    vibe: 'Expansão & Lazer Completo',
    condominiums: [
      {
        id: 'acqua-venture',
        name: 'Acqua Venture Europa 2',
        image: acquaVentureImg,
        subtitle: '2 Quartos no Jd. Europa, Portaria Imponente e Parque Aquático de 2.800m²',
        ctaMessage: 'Olá! Gostaria de mais informações e condições de lançamento do *Acqua Venture Europa 2* na Mangabeira com a Meta Imobiliária.',
      },
      {
        id: 'vale-rubi',
        name: 'Residencial Vale do Rubi',
        image: valeRubiImg,
        subtitle: 'Portaria Eletrônica com Totem Remoto, Monitoramento 24h, Elevador e Energia Solar',
        ctaMessage: 'Olá! Gostaria de mais informações, valores e simulação do *Residencial Vale do Rubi* na Mangabeira com a Meta Imobiliária.',
      },
      {
        id: 'portal-esmeraldas',
        name: 'Portal das Esmeraldas',
        image: portalEsmeraldasImg,
        subtitle: 'Portaria Inteligente (Reduz taxa de condomínio), Unidades com Varanda e Quintal',
        ctaMessage: 'Olá! Gostaria de mais informações e simulação do *Portal das Esmeraldas* na Mangabeira com a Meta Imobiliária.',
      },
      {
        id: 'verde-agata',
        name: 'Residencial Verde Ágata',
        image: verdeAgataImg,
        subtitle: 'Portaria Remota com Totem (+ Segurança, - Custos), Sustentabilidade e Ciclovia',
        ctaMessage: 'Olá! Gostaria de mais informações e simulação do *Residencial Verde Ágata* na Mangabeira com a Meta Imobiliária.',
      },
    ],
  },
  {
    id: 'bairro-sim',
    name: 'Bairro SIM',
    city: 'Feira de Santana - BA',
    tagline: '8 Condomínios em Destaque',
    description: 'A região nobre que mais cresce e se valoriza em Feira de Santana. Próxima à Av. Noide Cerqueira, Artêmia Pires, FTC e UNIFAN, com os melhores condomínios fechados, infraestrutura completa e alto padrão.',
    highlights: [
      'Horto Madero (Exclusividade e alto padrão construtivo)',
      'Reserva Leblon, Reserva Noronha & Reserva Pati',
      'Uniq Sossego & Link Artêmia (Mobilidade e conforto)',
      'Acqua Venture América & Atlantic Residence Park 2',
    ],
    image: hortoMaderoImg,
    vibe: 'Alto Padrão & Valorização',
    condominiums: [
      {
        id: 'horto-madero',
        name: 'Horto Madero',
        image: hortoMaderoImg,
        imageStyle: { transform: 'scale(1.3) translateY(-9%)', transformOrigin: 'center center' },
        subtitle: 'Condomínio de Casas de Alto Padrão no SIM',
        ctaMessage: 'Olá! Gostaria de mais informações e tabela do *Horto Madero* no Bairro SIM com a Meta Imobiliária.',
      },
      {
        id: 'reserva-leblon',
        name: 'Reserva Leblon',
        image: reservaLeblonImg,
        subtitle: 'Casas em Condomínio Fechado com Lazer Completo',
        ctaMessage: 'Olá! Gostaria de mais informações e simulação do *Reserva Leblon* no Bairro SIM com a Meta Imobiliária.',
      },
      {
        id: 'reserva-noronha',
        name: 'Reserva Noronha',
        image: reservaNoronhaImg,
        subtitle: 'Conceito Exclusivo, Segurança e Conforto no SIM',
        ctaMessage: 'Olá! Gostaria de mais informações e tabela do *Reserva Noronha* no Bairro SIM com a Meta Imobiliária.',
      },
      {
        id: 'reserva-pati',
        name: 'Reserva Pati',
        image: reservaPatiImg,
        subtitle: 'Condomínio Fechado com Infraestrutura Moderna',
        ctaMessage: 'Olá! Gostaria de mais informações e simulação do *Reserva Pati* no Bairro SIM com a Meta Imobiliária.',
      },
      {
        id: 'uniq-sossego',
        name: 'Uniq Sossego',
        image: uniqSossegoImg,
        subtitle: 'Praticidade, Segurança e Lazer para sua Família',
        ctaMessage: 'Olá! Gostaria de mais informações e condições do *Uniq Sossego* no Bairro SIM com a Meta Imobiliária.',
      },
      {
        id: 'acqua-venture-america',
        name: 'Acqua Venture América',
        image: acquaVentureAmericaImg,
        subtitle: 'Complexo Aquático e Estrutura de Clube no Bairro SIM',
        ctaMessage: 'Olá! Gostaria de mais informações e tabela do *Acqua Venture América* no Bairro SIM com a Meta Imobiliária.',
      },
      {
        id: 'atlantic-residence-park-2',
        name: 'Atlantic Residence Park 2',
        image: atlanticResidencePark2Img,
        subtitle: 'Lançamento com Lazer Completo e Excelente Localização',
        ctaMessage: 'Olá! Gostaria de mais informações e tabela do *Atlantic Residence Park 2* no Bairro SIM com a Meta Imobiliária.',
      },
      {
        id: 'link-artemia',
        name: 'Link Artêmia',
        image: linkArtemiaImg,
        subtitle: 'Localização Privilegiada na Av. Artêmia Pires',
        ctaMessage: 'Olá! Gostaria de mais informações e simulação do *Link Artêmia* no Bairro SIM com a Meta Imobiliária.',
      },
    ],
  },
  {
    id: 'papagaio',
    name: 'Papagaio',
    city: 'Feira de Santana - BA',
    tagline: '7 Condomínios em Destaque',
    description: 'Um dos bairros mais desejados e com expansão residencial consolidada em Feira de Santana. Oferece segurança, vias planejadas, proximidade às Avenidas Fraga Maia e Ayrton Senna, e ótimas opções de condomínios fechados.',
    highlights: [
      'Amoras Residence & Aster Residence (Alto padrão e exclusividade)',
      'Blend Papagaio & Mon Jardim (Lazer completo e modernidade)',
      'Residencial Jardins & Sândalo Residence (Conforto e segurança)',
      'Smart Papagaio (Praticidade e localização privilegiada)',
    ],
    image: amorasResidenceImg,
    vibe: 'Tranquilidade & Conforto',
    condominiums: [
      {
        id: 'amoras-residence',
        name: 'Amoras Residence',
        image: amorasResidenceImg,
        subtitle: 'Casas em Condomínio Fechado no Bairro Papagaio',
        ctaMessage: 'Olá! Gostaria de mais informações e tabela do *Amoras Residence* no Papagaio com a Meta Imobiliária.',
      },
      {
        id: 'aster-residence',
        name: 'Aster Residence',
        image: asterResidenceImg,
        subtitle: 'Conceito Moderno com Lazer Completo e Segurança',
        ctaMessage: 'Olá! Gostaria de mais informações e simulação do *Aster Residence* no Papagaio com a Meta Imobiliária.',
      },
      {
        id: 'blend-papagaio',
        name: 'Blend Papagaio',
        image: blendPapagaioImg,
        subtitle: 'Viva o Melhor do Papagaio com Estrutura Completa de Clube',
        ctaMessage: 'Olá! Gostaria de mais informações e condições do *Blend Papagaio* com a Meta Imobiliária.',
      },
      {
        id: 'mon-jardim',
        name: 'Mon Jardim',
        image: monJardimImg,
        subtitle: 'Condomínio Fechado com Áreas Verdes e Espaço Família',
        ctaMessage: 'Olá! Gostaria de mais informações e tabela do *Mon Jardim* no Papagaio com a Meta Imobiliária.',
      },
      {
        id: 'residencial-jardins',
        name: 'Residencial Jardins',
        image: residencialJardinsImg,
        subtitle: 'Qualidade Construtiva e Localização Privilegiada no Papagaio',
        ctaMessage: 'Olá! Gostaria de mais informações e simulação do *Residencial Jardins* no Papagaio com a Meta Imobiliária.',
      },
      {
        id: 'sandalo-residence',
        name: 'Sândalo Residence',
        image: sandaloResidenceImg,
        subtitle: 'Sofisticação, Conforto e Segurança para sua Família',
        ctaMessage: 'Olá! Gostaria de mais informações e tabela do *Sândalo Residence* no Papagaio com a Meta Imobiliária.',
      },
      {
        id: 'smart-papagaio',
        name: 'Smart Papagaio',
        image: smartPapagaioImg,
        subtitle: 'Conectividade, Praticidade e Fácil Acesso à Fraga Maia',
        ctaMessage: 'Olá! Gostaria de mais informações e condições do *Smart Papagaio* com a Meta Imobiliária.',
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'imoveis-planta',
    title: 'Imóveis na planta',
    description: '',
    iconName: 'Building2',
    badge: 'LANÇAMENTOS',
    highlights: [
      'Valorização durante o período de construção;',
      'Entrada parcelada no boleto;',
      'Pague sua 1ª prestação quando receber o imóvel.',
    ],
    ctaText: 'VER LANÇAMENTOS',
  },
  {
    id: 'imoveis-prontos',
    title: 'Prontos para morar',
    description: '',
    iconName: 'Home',
    badge: 'PRONTOS',
    highlights: [
      'Saia rápido do aluguel;',
      'Utilize seu FGTS para dar entrada;',
      'Sem taxa de condomínio.',
    ],
    ctaText: 'BUSCAR PRONTOS',
  },
  {
    id: 'aluguel',
    title: 'Aluguel',
    description: '',
    iconName: 'KeyRound',
    badge: 'ALUGUEL',
    highlights: [
      'Opções residenciais e comerciais;',
      'Nos melhores bairros de FSA;',
      'Alugue com segurança.',
    ],
    ctaText: 'OPÇÕES DE ALUGUEL',
  },
  {
    id: 'divulgue-aqui',
    title: 'Divulgue aqui',
    description: '',
    iconName: 'TrendingUp',
    badge: 'DIVULGUE',
    highlights: [
      'Divulgue seu imóvel conosco;',
      'Comerciais ou residenciais;',
      'Venda ou aluguel.',
    ],
    ctaText: 'DIVULGAR IMÓVEL',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Cláudio & Juliana Silva',
    role: 'Compradores de Imóvel na Planta (SIM / Feira de Santana)',
    rating: 5,
    comment: 'Mais que imóveis, realizamos um sonho antigo! A equipe da Meta Imobiliária nos ajudou a entender o planejamento das parcelas sem sustos. Corretores extremamente atenciosos.',
    location: 'Feira de Santana / BA',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 't-2',
    name: 'Marcos Vinícius',
    role: 'Investidor Imobiliário',
    rating: 5,
    comment: 'Procurei a Meta para entender sobre a valorização do Bairro SIM. Atendimento impecável, clareza nas informações e total transparência. Recomendo fortemente!',
    location: 'Feira de Santana / BA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 't-3',
    name: 'Renata Albuquerque',
    role: 'Proprietária',
    rating: 5,
    comment: 'Coloquei minha casa para venda com a Meta Imobiliária. O suporte jurídico e a avaliação foram nota dez, e o imóvel foi vendido com rapidez e segurança.',
    location: 'Feira de Santana / BA',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },
];
