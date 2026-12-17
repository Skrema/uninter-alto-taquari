export type BannerTone = 'whatsapp' | 'enrollment' | 'institutional' | 'location' | 'univirtus';

export interface PoloInfo {
  brand: string;
  poloName: string;
  cityState: string;
  tagline: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  address: string;
  hours: string;
  instagramHandle: string;
  instagramUrl: string;
  mapsUrl: string;
}

export interface BannerItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
  tone: BannerTone;
  highlights?: string[];
}

export const POLO_INFO: PoloInfo = {
  brand: 'UNINTER',
  poloName: 'Polo Alto Taquari',
  cityState: 'Alto Taquari - MT',
  tagline: '+500 cursos EAD e semipresenciais com atendimento humanizado no polo.',
  whatsappNumber: '5566997188091',
  whatsappDefaultMessage:
    'Olá! Vim pelo Instagram e gostaria de informações sobre cursos e matrícula na Uninter Alto Taquari.',
  address: 'Av. Angélica, 75 – Sala 3, Centro • Alto Taquari - MT',
  hours: 'Seg a Sex: 9h às 19h • Sáb: 8h às 12h',
  instagramHandle: '@uninter.taquari',
  instagramUrl: 'https://www.instagram.com/uninter.taquari/',
  mapsUrl:
    'https://www.google.com/maps/dir//Av.+Ang%C3%A9lica,+75+-+Sala+3+-+Centro,+Alto+Taquari+-+MT,+78785-000/@-17.8357093,-53.3647642,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x937d03001f97bb03:0xe902b9c74ac18e8f!2m2!1d-53.2823624!2d-17.8357266?entry=ttu&g_ep=EgoyMDI1MTEyMC4xIKXMDSoASAFQAw%3D%3D',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${POLO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const COURSE_MODALITIES = [
  'Graduação EAD / Semipresencial',
  'Pós-Graduação',
  'Curso Técnico',
  'Curso Profissionalizante',
] as const;

export const MAIN_BANNERS: BannerItem[] = [
  {
    id: 'whatsapp',
    badge: 'Atendimento rápido • Seg a Sáb',
    title: 'Fale Conosco no WhatsApp',
    description: 'Tire dúvidas sobre bolsas, valores, transferência e matrícula gratuita.',
    ctaLabel: 'Chamar no WhatsApp',
    url: buildWhatsAppUrl(POLO_INFO.whatsappDefaultMessage),
    tone: 'whatsapp',
  },
  {
    id: 'inscreva-se',
    badge: 'Matrícula gratuita • Condições do mês',
    title: 'Inscreva-se Agora',
    description: 'Escolha entre graduação, pós-graduação, técnicos e cursos profissionalizantes.',
    ctaLabel: 'Ver cursos e se inscrever',
    url: 'https://www.uninter.com/graduacao/a-distancia/?utm_source=instagram&utm_medium=bio&utm_campaign=polo_alto_taquari',
    tone: 'enrollment',
    highlights: ['+500 cursos', 'Descontos exclusivos', 'Suporte no polo'],
  },
  {
    id: 'institucional',
    badge: 'Centro Universitário',
    title: 'Conheça a Uninter',
    description: 'Estrutura completa, materiais atualizados e acompanhamento próximo em Alto Taquari.',
    ctaLabel: 'Acessar portal Uninter',
    url: 'https://www.uninter.com/?utm_source=instagram&utm_medium=bio&utm_campaign=polo_alto_taquari',
    tone: 'institutional',
  },
  {
    id: 'localizacao',
    badge: 'Atendimento presencial',
    title: 'Venha nos Visitar',
    description: `${POLO_INFO.address} — ${POLO_INFO.hours}`,
    ctaLabel: 'Abrir rota no Google Maps',
    url: POLO_INFO.mapsUrl,
    tone: 'location',
  },
];

export const STUDENT_BANNER: BannerItem = {
  id: 'univirtus',
  badge: 'Área do Aluno',
  title: 'Portal Univirtus (AVA)',
  description: 'Acesse suas disciplinas, aulas, provas, atividades, materiais e notas.',
  ctaLabel: 'Entrar no Univirtus',
  url: 'https://univirtus.uninter.com/ava/web/',
  tone: 'univirtus',
};
