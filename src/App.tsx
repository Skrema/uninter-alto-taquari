import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRightLeft,
  Award,
  BookOpen,
  CalendarCheck,
  Check,
  ClipboardList,
  Clock,
  Copy,
  CreditCard,
  FileCheck2,
  FileText,
  Globe,
  GraduationCap,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
  UserCheck,
  Youtube,
} from 'lucide-react';
import ActionCard from './components/ActionCard';
import CourseQuickForm from './components/CourseQuickForm';
import FaqSection from './components/FaqSection';
import PoloGallery from './components/PoloGallery';
import {
  ENROLLMENT_DOCUMENTS,
  GOOGLE_REVIEW_URL,
  HERO_PHOTO_FILE,
  HOLIDAY_BANNER,
  POLO_INFO,
  buildWhatsAppUrl,
  type AudienceTab,
} from './data/links';
import { trackClick } from './utils/analytics';
import { getPoloOpenStatus } from './utils/poloHours';

const HERO_IMAGE_URL = `${import.meta.env.BASE_URL}${HERO_PHOTO_FILE}`;

function App() {
  const [activeTab, setActiveTab] = useState<AudienceTab>('candidato');
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [openStatus, setOpenStatus] = useState(() => getPoloOpenStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setOpenStatus(getPoloOpenStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(POLO_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      window.open(POLO_INFO.mapsUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const candidateWhatsAppUrl = buildWhatsAppUrl(POLO_INFO.whatsappCandidateMessage);
  const transferWhatsAppUrl = buildWhatsAppUrl(POLO_INFO.whatsappTransferMessage);
  const studentWhatsAppUrl = buildWhatsAppUrl(POLO_INFO.whatsappStudentMessage);

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900">
      {/* Faixa editável de recesso/feriado no topo */}
      {HOLIDAY_BANNER.enabled && (
        <div
          role="status"
          className="bg-[#F5B800] px-4 py-2 text-center text-xs font-semibold text-[#002147]"
        >
          <span className="inline-flex items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>
              <strong>{HOLIDAY_BANNER.title}:</strong> {HOLIDAY_BANNER.message}
            </span>
          </span>
        </div>
      )}

      {/* Barra superior institucional */}
      <header className="sticky top-0 z-20 bg-[#003A70]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-[480px] items-center justify-between gap-2 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5B800] text-base font-extrabold text-[#003A70] shadow-sm">
              U
            </div>
            <div>
              <p className="text-sm font-bold leading-tight tracking-wide">
                {POLO_INFO.brand}
              </p>
              <p className="text-[11px] font-medium text-white/80">
                {POLO_INFO.poloName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                openStatus.isOpen
                  ? 'border border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
                  : 'border border-white/15 bg-white/10 text-white/85'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  openStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-300'
                }`}
              />
              {openStatus.label}
            </span>

            <a
              href={POLO_INFO.univirtusUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick('univirtus', POLO_INFO.univirtusUrl)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#F5B800]" />
              Univirtus
            </a>
          </div>
        </div>
        <div className="h-1 w-full bg-[#F5B800]" />
      </header>

      <main className="mx-auto max-w-[480px] px-4 py-5">
        {/* Hero visual do Polo (foto real do polo ou banner institucional limpo) */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#002855] via-[#003A70] to-[#001F40] shadow-lg shadow-[#003A70]/15">
          {!heroImageFailed && (
            <>
              <img
                src={HERO_IMAGE_URL}
                alt="Fachada do Polo Uninter Alto Taquari - MT"
                onError={() => setHeroImageFailed(true)}
                className="h-44 w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F40] via-[#002855]/80 to-[#002855]/15" />
            </>
          )}

          <div
            className={`relative px-5 pb-5 text-white ${
              heroImageFailed ? 'pt-6' : '-mt-28 pt-6'
            }`}
          >
            <span className="inline-flex items-center rounded-full bg-[#F5B800] px-2.5 py-0.5 text-[11px] font-bold text-[#002147]">
              Polo Oficial • Alto Taquari - MT
            </span>
            <h1 className="mt-2 text-xl font-bold leading-snug tracking-tight">
              Acesso rápido para candidatos e alunos do polo
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-white/85">
              {POLO_INFO.tagline}
            </p>
          </div>
        </section>

        {/* Seletor Candidato (padrão) vs Aluno */}
        <div
          role="tablist"
          aria-label="Perfil de acesso"
          className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'candidato'}
            onClick={() => setActiveTab('candidato')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
              activeTab === 'candidato'
                ? 'bg-[#003A70] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            Quero estudar
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'aluno'}
            onClick={() => setActiveTab('aluno')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
              activeTab === 'aluno'
                ? 'bg-[#003A70] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <UserCheck className="h-4 w-4" />
            Já sou aluno
          </button>
        </div>

        {/* Conteúdo separado por aba */}
        <div className="mt-4">
          {activeTab === 'candidato' ? (
            <section aria-label="Para candidatos" className="space-y-3">
              {/* Destaques reais sem inventar valores */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-[#F5B800]/50 bg-amber-50/90 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#8A6400]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>Matrícula grátis</span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-700">
                    Curso de inglês incluso na graduação EAD e semipresencial.
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#003A70]">
                    <Award className="h-3.5 w-3.5 shrink-0" />
                    <span>Pós 100% EAD</span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-700">
                    Faça uma Pós-Graduação 100% EAD com segunda pós grátis.
                  </p>
                </div>
              </div>

              <ActionCard
                variant="whatsapp"
                title="Falar com o polo no WhatsApp"
                description={`Consulte valores, disponibilidade do curso e matrícula pelo ${POLO_INFO.whatsappDisplay}.`}
                actionLabel="Chamar no WhatsApp"
                href={candidateWhatsAppUrl}
                icon={<MessageCircle className="h-5 w-5" />}
                onTrack={() => trackClick('whatsapp', candidateWhatsAppUrl)}
              />

              <CourseQuickForm />

              <ActionCard
                variant="primary"
                title="Graduação EAD e semipresencial"
                description="Conheça os cursos de graduação no portal oficial da Uninter e consulte valores no polo."
                actionLabel="Ver catálogo de graduação"
                href={POLO_INFO.coursesUrl}
                icon={<GraduationCap className="h-5 w-5" />}
                onTrack={() => trackClick('cursos_graduacao', POLO_INFO.coursesUrl)}
              />

              <ActionCard
                title="Pós-Graduação 100% EAD (2ª pós grátis)"
                description="Especializações e MBAs 100% EAD no portal oficial da Uninter."
                actionLabel="Ver cursos de pós-graduação"
                href={POLO_INFO.posCoursesUrl}
                icon={<Award className="h-5 w-5" />}
                onTrack={() => trackClick('cursos_pos', POLO_INFO.posCoursesUrl)}
              />

              <ActionCard
                title="Transferência ou ingresso com ENEM"
                description="Já estuda em outra instituição ou fez o ENEM? Fale com o polo para orientar sua entrada."
                actionLabel="Consultar no WhatsApp"
                href={transferWhatsAppUrl}
                icon={<ArrowRightLeft className="h-5 w-5" />}
                onTrack={() => trackClick('whatsapp', transferWhatsAppUrl)}
              />

              {/* Documentos necessários para matrícula */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-[#003A70]" />
                  <h2 className="text-sm font-bold text-slate-900">
                    Documentos para matrícula
                  </h2>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                  {ENROLLMENT_DOCUMENTS.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5B800]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ActionCard
                title="Portal institucional Uninter"
                description="Acesse informações oficiais, formas de ingresso e estrutura da Uninter."
                actionLabel="Abrir uninter.com"
                href={POLO_INFO.portalUrl}
                icon={<Globe className="h-5 w-5" />}
              />
            </section>
          ) : (
            <section aria-label="Links úteis do aluno" className="space-y-3">
              <ActionCard
                variant="primary"
                title="Univirtus — Aulas e APOLs"
                description="Acesse o AVA para assistir às aulas, fazer APOLs, provas e acompanhar notas."
                actionLabel="Entrar no Univirtus"
                href={POLO_INFO.univirtusUrl}
                icon={<BookOpen className="h-5 w-5" />}
                onTrack={() => trackClick('univirtus', POLO_INFO.univirtusUrl)}
              />

              <ActionCard
                title="Agendar orientação com o Professor Murillo Philip"
                description="Terça a Sábado, das 09h às 20h (Horário de Brasília/São Paulo)."
                details={[
                  'Fuso horário: verifique no canto superior direito da agenda. Alto Taquari segue Brasília, mas seu aparelho pode exibir no horário de MT (-1h).',
                  'Traga seu RU e anote suas dúvidas. Link do Meet enviado por e-mail após agendar.',
                ]}
                actionLabel="Agendar horário"
                href={POLO_INFO.scheduleOrientationUrl}
                icon={<CalendarCheck className="h-5 w-5" />}
                onTrack={() =>
                  trackClick('agendar_orientacao', POLO_INFO.scheduleOrientationUrl)
                }
              />

              <ActionCard
                title="Pagamentos e 2ª via de boleto"
                description="Gere boletos, consulte mensalidades e realize pagamentos."
                actionLabel="Acessar pagamentos"
                href={POLO_INFO.studentPaymentsUrl}
                icon={<CreditCard className="h-5 w-5" />}
              />

              <ActionCard
                title="Solicitar serviço (Protocolo)"
                description="Peça declaração de matrícula, histórico, aproveitamento e afins."
                actionLabel="Abrir protocolo"
                href={POLO_INFO.studentProtocolUrl}
                icon={<ClipboardList className="h-5 w-5" />}
              />

              <ActionCard
                title="Secretaria Digital — Diploma e Certificado"
                description="Solicite e acompanhe a emissão do seu diploma ou certificado."
                actionLabel="Acessar Secretaria Digital"
                href={POLO_INFO.studentDigitalSecretaryUrl}
                icon={<Award className="h-5 w-5" />}
              />

              <ActionCard
                title="Tabela de preços de serviços"
                description="Consulte os valores oficiais dos serviços acadêmicos da Uninter."
                actionLabel="Ver tabela de serviços"
                href={POLO_INFO.studentServicePricesUrl}
                icon={<FileText className="h-5 w-5" />}
              />

              <ActionCard
                variant="whatsapp"
                title="Suporte ao aluno no WhatsApp"
                description="Atendimento do polo para provas presenciais, documentos e orientações."
                actionLabel="Falar com a secretaria"
                href={studentWhatsAppUrl}
                icon={<MessageCircle className="h-5 w-5" />}
                onTrack={() => trackClick('whatsapp_aluno', studentWhatsAppUrl)}
              />
            </section>
          )}
        </div>

        {/* Galeria curta Conheça o polo */}
        <PoloGallery />

        {/* Localização, horários e avaliação no Google */}
        <section
          aria-label="Endereço, horário e avaliação do polo"
          className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003A70]/[0.07] text-[#003A70]">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Visite nosso polo
                </h2>
                <p className="mt-0.5 text-[13px] text-slate-600">
                  {POLO_INFO.address}
                </p>
              </div>
            </div>

            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                openStatus.isOpen
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border border-slate-200 bg-slate-100 text-slate-600'
              }`}
            >
              {openStatus.label}
            </span>
          </div>

          <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2.5 text-xs text-slate-600">
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#003A70]" />
              <div className="space-y-0.5">
                <p className="font-semibold text-slate-800">{openStatus.detail}</p>
                <p>{POLO_INFO.hoursWeekday}</p>
                <p>{POLO_INFO.hoursSaturday}</p>
                <p>{POLO_INFO.hoursSunday}</p>
                <p className="text-[11px] text-slate-500">
                  {POLO_INFO.hoursTimezone}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <a
              href={POLO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200"
            >
              <MapPin className="h-3.5 w-3.5 text-[#003A70]" />
              Abrir no Maps
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200"
            >
              {copiedAddress ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#003A70]" />
                  Copiar endereço
                </>
              )}
            </button>
          </div>

          {/* Botão Avaliar o polo no Google */}
          {GOOGLE_REVIEW_URL ? (
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick('avaliar_google', GOOGLE_REVIEW_URL)}
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#F5B800]/60 bg-amber-50 px-3 py-2.5 text-xs font-bold text-[#002147] transition-colors hover:bg-amber-100"
            >
              <Star className="h-4 w-4 fill-[#F5B800] text-[#D99B00]" />
              Avaliar o polo no Google
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Link de avaliação do Google a configurar em src/data/links.ts"
              className="mt-2.5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-400"
            >
              <Star className="h-4 w-4" />
              Avaliar o polo no Google (link em configuração)
            </button>
          )}
        </section>

        {/* FAQ */}
        <FaqSection />

        {/* Rodapé com redes e aviso de privacidade */}
        <footer className="mt-8 pb-24 text-center text-xs text-slate-500 sm:pb-6">
          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Redes do polo
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={POLO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <Instagram className="h-3.5 w-3.5 text-[#003A70]" />
              Instagram
            </a>

            <a
              href={POLO_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <span className="text-[11px] font-extrabold text-[#003A70]">TT</span>
              TikTok
            </a>

            <a
              href={POLO_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <Youtube className="h-3.5 w-3.5 text-[#003A70]" />
              YouTube
            </a>
          </div>

          <p className="mx-auto mt-4 max-w-[380px] text-[11px] leading-relaxed text-slate-400">
            Privacidade: não coletamos dados sensíveis nesta página. Ao clicar nos
            botões, você é direcionado aos canais oficiais da Uninter ou do polo.
          </p>
          <p className="mt-2 font-medium text-slate-500">
            © UNINTER • {POLO_INFO.poloName}
          </p>
        </footer>
      </main>

      {/* Botão flutuante de WhatsApp no celular (sem cobrir o rodapé graças ao pb-24) */}
      <a
        href={candidateWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp do polo"
        onClick={() => trackClick('whatsapp_flutuante', candidateWhatsAppUrl)}
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-950/25 transition-transform hover:bg-[#166534] active:scale-95 sm:hidden"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}

export default App;
