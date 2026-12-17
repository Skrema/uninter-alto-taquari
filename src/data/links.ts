export type AudienceTab = 'candidato' | 'aluno';

export const POLO_INFO = {
  brand: 'UNINTER',
  poloName: 'Polo Alto Taquari - MT',
  tagline: 'Graduação, Pós-Graduação, Técnicos e Profissionalizantes',
  whatsappNumber: '5566997188091',
  whatsappCandidateMessage:
    'Olá! Vim pelo Instagram e gostaria de informações sobre cursos e matrícula na Uninter Alto Taquari.',
  whatsappStudentMessage:
    'Olá! Já sou aluno da Uninter Alto Taquari e preciso de atendimento do polo.',
  address: 'Av. Angélica, 75 – Sala 3, Centro • Alto Taquari - MT',
  hoursWeekday: 'Seg a Sex: 9h às 12h • 14h às 19h24',
  hoursSaturday: 'Sábado: 9h às 12h • 13h às 18h24',
  hoursTimezone: 'Horário de Brasília',
  instagramHandle: '@uninter.taquari',
  instagramUrl: 'https://www.instagram.com/uninter.taquari/',
  univirtusUrl: 'https://univirtus.uninter.com/ava/web/',
  studentProtocolUrl: 'https://login.uninter.com/protocolo',
  studentPaymentsUrl: 'https://login.uninter.com/pagamentos',
  studentDigitalSecretaryUrl: 'https://login.uninter.com/secretariadigital',
  studentServicePricesUrl: 'https://www.uninter.com/tabela-de-precos-de-servicos/',
  scheduleOrientationUrl:
    'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1i9ZYDh6xmqwJkMmH-OLMqRQW5SBVtTbOSjAk2QR7LJO4d6dqC2dOKi5Bv_18CS2yWf6ogOLUI',
  coursesUrl:
    'https://www.uninter.com/graduacao/a-distancia/?utm_source=instagram&utm_medium=bio&utm_campaign=polo_alto_taquari',
  portalUrl:
    'https://www.uninter.com/?utm_source=instagram&utm_medium=bio&utm_campaign=polo_alto_taquari',
  mapsUrl:
    'https://www.google.com/maps/dir//Av.+Ang%C3%A9lica,+75+-+Sala+3+-+Centro,+Alto+Taquari+-+MT,+78785-000/@-17.8357093,-53.3647642,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x937d03001f97bb03:0xe902b9c74ac18e8f!2m2!1d-53.2823624!2d-17.8357266?entry=ttu&g_ep=EgoyMDI1MTEyMC4xIKXMDSoASAFQAw%3D%3D',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${POLO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const COURSE_MODALITIES = [
  'Graduação EAD',
  'Pós-Graduação',
  'Curso Técnico',
  'Profissionalizante',
] as const;
