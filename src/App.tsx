import { useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarCheck,
  Check,
  ClipboardList,
  Clock,
  Copy,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Instagram,
  MapPin,
  MessageCircle,
  UserCheck,
} from 'lucide-react';
import ActionCard from './components/ActionCard';
import CourseQuickForm from './components/CourseQuickForm';
import { POLO_INFO, buildWhatsAppUrl, type AudienceTab } from './data/links';

const HERO_IMAGE_URL = `${import.meta.env.BASE_URL}hero-polo.jpg`;

function App() {
  const [activeTab, setActiveTab] = useState<AudienceTab>('candidato');
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(POLO_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      window.open(POLO_INFO.mapsUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900">
      {/* Barra superior institucional */}
      <header className="sticky top-0 z-20 bg-[#003A70]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-[460px] items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5B800] text-base font-extrabold text-[#003A70] shadow-sm">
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

          <a
            href={POLO_INFO.univirtusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#F5B800]" />
            Univirtus
          </a>
        </div>
        <div className="h-1 w-full bg-[#F5B800]" />
      </header>

      <main className="mx-auto max-w-[460px] px-4 py-5">
        {/* Hero visual do Polo */}
        <section className="relative overflow-hidden rounded-3xl bg-[#002855] shadow-lg shadow-[#003A70]/15">
          <img
            src={HERO_IMAGE_URL}
            alt="Espaço de estudos Uninter Polo Alto Taquari"
            className="h-44 w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001F40] via-[#002855]/75 to-[#002855]/15" />

          <div className="relative -mt-28 px-5 pb-5 pt-6 text-white">
            <span className="inline-flex items-center rounded-full bg-[#F5B800] px-2.5 py-0.5 text-[11px] font-bold text-[#002147]">
              Polo Oficial • Alto Taquari - MT
            </span>
            <h1 className="mt-2 text-xl font-bold leading-snug tracking-tight">
              Sua faculdade com suporte presencial perto de você
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-white/85">
              {POLO_INFO.tagline}
            </p>
          </div>
        </section>

        {/* Faixa de destaques */}
        <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200/80 bg-white px-3 py-2.5 text-center shadow-sm">
          <div>
            <p className="text-sm font-bold text-[#003A70]">+500</p>
            <p className="text-[11px] text-slate-500">Cursos EAD</p>
          </div>
          <div className="border-x border-slate-200/80">
            <p className="text-sm font-bold text-[#003A70]">Nota 5</p>
            <p className="text-[11px] text-slate-500">No MEC</p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#003A70]">Seg–Sáb</p>
            <p className="text-[11px] text-slate-500">Suporte local</p>
          </div>
        </div>

        {/* Seletor Candidato vs Aluno */}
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

        {/* Conteúdo por perfil */}
        <div className="mt-4">
          {activeTab === 'candidato' ? (
            <section aria-label="Opções para candidatos" className="space-y-3">
              <ActionCard
                variant="whatsapp"
                title="Falar com o polo no WhatsApp"
                description="Tire dúvidas sobre valores, bolsas, transferência e matrícula gratuita."
                actionLabel="Chamar no WhatsApp"
                href={buildWhatsAppUrl(POLO_INFO.whatsappCandidateMessage)}
                icon={<MessageCircle className="h-5 w-5" />}
              />

              <CourseQuickForm />

              <ActionCard
                title="Agendar orientação com o Professor Murillo Philip"
                description="Terça a Sábado, das 09h às 20h (Horário de Brasília/São Paulo)."
                details={[
                  'Fuso horário: verifique no canto superior direito da agenda. Alto Taquari segue Brasília, mas seu aparelho pode exibir no horário de MT (-1h).',
                  'Link do Meet enviado por e-mail após agendar. Anote suas dúvidas antes da chamada.',
                ]}
                actionLabel="Agendar horário"
                href={POLO_INFO.scheduleOrientationUrl}
                icon={<CalendarCheck className="h-5 w-5" />}
              />

              <ActionCard
                variant="primary"
                title="Ver catálogo de cursos e se inscrever"
                description="Mais de 500 cursos EAD e semipresenciais com suporte presencial em Alto Taquari."
                actionLabel="Acessar cursos Uninter"
                href={POLO_INFO.coursesUrl}
                icon={<GraduationCap className="h-5 w-5" />}
              />

              <ActionCard
                title="Conhecer o portal oficial Uninter"
                description="Informações institucionais, formas de ingresso e diferenciais."
                actionLabel="Abrir uninter.com"
                href={POLO_INFO.portalUrl}
                icon={<Globe className="h-5 w-5" />}
              />
            </section>
          ) : (
            <section aria-label="Opções para alunos" className="space-y-3">
              <ActionCard
                variant="primary"
                title="Univirtus — Aulas e APOLs"
                description="Acesse o AVA para assistir às aulas, fazer APOLs, provas e acompanhar notas."
                actionLabel="Entrar no Univirtus"
                href={POLO_INFO.univirtusUrl}
                icon={<BookOpen className="h-5 w-5" />}
              />

              <ActionCard
                title="Gerar boleto e pagamentos"
                description="Emita 2ª via de boleto, acompanhe mensalidades e realize pagamentos."
                actionLabel="Acessar pagamentos"
                href={POLO_INFO.studentPaymentsUrl}
                icon={<CreditCard className="h-5 w-5" />}
              />

              <ActionCard
                title="Solicitar serviço (Protocolo)"
                description="Peça declaração de matrícula, histórico, aproveitamento e outros serviços."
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
                href={buildWhatsAppUrl(POLO_INFO.whatsappStudentMessage)}
                icon={<MessageCircle className="h-5 w-5" />}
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
              />
            </section>
          )}
        </div>

        {/* Bloco de localização e horário do polo */}
        <section
          aria-label="Endereço e horário do polo"
          className="mt-5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003A70]/[0.07] text-[#003A70]">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Visite nosso polo
              </p>
              <p className="mt-0.5 text-[13px] text-slate-600">
                {POLO_INFO.address}
              </p>
              <div className="mt-2 space-y-1 text-xs text-slate-600">
                <div className="flex items-start gap-1.5">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#003A70]" />
                  <div>
                    <p>{POLO_INFO.hoursWeekday}</p>
                    <p>{POLO_INFO.hoursSaturday}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                      {POLO_INFO.hoursTimezone}
                    </p>
                  </div>
                </div>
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
        </section>

        <footer className="mt-6 pb-4 text-center text-xs text-slate-500">
          <a
            href={POLO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <Instagram className="h-3.5 w-3.5 text-[#003A70]" />
            {POLO_INFO.instagramHandle}
          </a>
          <p className="mt-3">© UNINTER EDUCACIONAL S/A • {POLO_INFO.poloName}</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
