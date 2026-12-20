import fachadaImg from '../assets/polo/fachada.jpg';
import entradaImg from '../assets/polo/entrada.jpg';
import placaImg from '../assets/polo/placa.jpg';

// ============================================================================
// CONFIGURAÇÃO RÁPIDA DO POLO (edite aqui quando precisar atualizar links/avisos)
// ============================================================================

export const HOLIDAY_BANNER = {
  // Troque para `true` e ajuste o texto em períodos de recesso ou feriado
  enabled: false,
  title: 'Aviso de funcionamento',
  message: 'Atendimento normal em Alto Taquari - MT. Confira os horários abaixo.',
};

// Cole aqui o link oficial de avaliação do polo no Google quando disponível
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CY-OwUrHuQLpEAE/review';

export type AudienceTab = 'candidato' | 'aluno';

export interface PoloPhoto {
  src: string;
  alt: string;
  caption: string;
}

export const HERO_PHOTO_SRC = fachadaImg;

export const POLO_PHOTOS: PoloPhoto[] = [
  {
    src: fachadaImg,
    alt: 'Fachada frontal do Polo Uninter Alto Taquari - MT',
    caption: 'Fachada frontal',
  },
  {
    src: entradaImg,
    alt: 'Entrada do Polo Uninter Alto Taquari - MT',
    caption: 'Entrada do polo',
  },
  {
    src: placaImg,
    alt: 'Detalhe da fachada e placa do Polo Uninter Alto Taquari - MT',
    caption: 'Identificação',
  },
];

export const POLO_INFO = {
  brand: 'UNINTER',
  poloName: 'Polo Alto Taquari - MT',
  tagline:
    'Graduação EAD e semipresencial, Pós-Graduação 100% EAD, Técnicos e Profissionalizantes',
  whatsappNumber: '5566997188091',
  whatsappDisplay: '(66) 99718-8091',
  whatsappCandidateMessage:
    'Olá! Vim pelo Instagram e gostaria de informações sobre matrícula gratuita, curso de inglês incluso e valores na Uninter Alto Taquari.',
  whatsappTransferMessage:
    'Olá! Tenho interesse em transferência ou ingresso com nota do ENEM na Uninter Alto Taquari.',
  whatsappStudentMessage:
    'Olá! Já sou aluno da Uninter Alto Taquari e preciso de atendimento do polo.',
  address: 'Av. Angélica, 75, Sala 3, Centro • Alto Taquari - MT',
  hoursWeekday: 'Seg a Sex: 09h às 12h • 14h às 19h24',
  hoursSaturday: 'Sábado: 09h às 12h • 13h às 18h24',
  hoursSunday: 'Domingo: Fechado',
  hoursTimezone: 'Horário de Brasília',

  // Redes sociais do polo
  instagramHandle: '@uninter.taquari',
  instagramUrl: 'https://www.instagram.com/uninter.taquari/',
  tiktokHandle: '@uninter.taquari',
  tiktokUrl: 'https://www.tiktok.com/@uninter.taquari',
  youtubeHandle: '@uninter.taquari',
  youtubeUrl: 'https://www.youtube.com/@uninter.taquari',

  // Links do aluno
  univirtusUrl: 'https://univirtus.uninter.com/ava/web/',
  studentProtocolUrl: 'https://login.uninter.com/protocolo',
  studentPaymentsUrl: 'https://login.uninter.com/pagamentos',
  studentDigitalSecretaryUrl: 'https://login.uninter.com/secretariadigital',
  studentServicePricesUrl: 'https://www.uninter.com/tabela-de-precos-de-servicos/',
  scheduleOrientationUrl:
    'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1i9ZYDh6xmqwJkMmH-OLMqRQW5SBVtTbOSjAk2QR7LJO4d6dqC2dOKi5Bv_18CS2yWf6ogOLUI',

  // Links institucionais (com UTM do polo)
  coursesUrl:
    'https://www.uninter.com/graduacao/?utm_source=instagram&utm_medium=bio&utm_campaign=polo_alto_taquari&utm_content=graduacao',
  posCoursesUrl:
    'https://www.uninter.com/pos-graduacao/?utm_source=instagram&utm_medium=bio&utm_campaign=polo_alto_taquari&utm_content=pos_graduacao',
  portalUrl:
    'https://www.uninter.com/?utm_source=instagram&utm_medium=bio&utm_campaign=polo_alto_taquari&utm_content=portal',
  mapsUrl:
    'https://www.google.com/maps/dir//Av.+Ang%C3%A9lica,+75+-+Sala+3+-+Centro,+Alto+Taquari+-+MT,+78785-000/@-17.8357093,-53.3647642,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x937d03001f97bb03:0xe902b9c74ac18e8f!2m2!1d-53.2823624!2d-17.8357266?entry=ttu&g_ep=EgoyMDI1MTEyMC4xIKXMDSoASAFQAw%3D%3D',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${POLO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const COURSE_MODALITIES = [
  'Graduação EAD e Semipresencial',
  'Pós-Graduação 100% EAD',
  'Curso Técnico',
  'Profissionalizante',
] as const;

export const ENROLLMENT_DOCUMENTS = [
  'RG e CPF',
  'Certidão de Nascimento ou Casamento',
  'Comprovante de Residência atualizado',
  'Histórico Escolar e Certificado de Conclusão do Ensino Médio (para Graduação/Técnico)',
  'Diploma de Graduação (para Pós-Graduação)',
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Precisa ir ao polo?',
    answer:
      'Na graduação EAD e semipresencial, você estuda pelo AVA e conta com suporte presencial no polo sempre que precisar (documentação, orientações ou atividades presenciais do curso). Já a pós-graduação é 100% EAD.',
  },
  {
    question: 'Como funciona a prova presencial?',
    answer:
      'As avaliações seguem o calendário oficial da sua disciplina no Univirtus. Quando houver prova presencial ou agendamento no polo, nossa secretaria orienta as datas e horários disponíveis.',
  },
  {
    question: 'Como agendo atendimento com o orientador?',
    answer:
      'Basta clicar em "Agendar orientação com o Professor Murillo Philip" na seção de Links úteis do aluno. O atendimento ocorre de terça a sábado, das 09h às 20h (horário de Brasília), e o link do Google Meet chega por e-mail.',
  },
  {
    question: 'Quais documentos levo para a matrícula?',
    answer:
      'RG, CPF, Certidão de Nascimento ou Casamento, Comprovante de Residência e Histórico/Certificado de Conclusão do Ensino Médio (ou Diploma de Graduação para cursos de Pós-Graduação).',
  },
  {
    question: 'Como falo com a secretaria do polo?',
    answer:
      'Você pode chamar direto no WhatsApp (66) 99718-8091 ou visitar o polo na Av. Angélica, 75, Sala 3, Centro, Alto Taquari - MT, dentro do horário de atendimento.',
  },
];
