import { useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  Copy,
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
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900">
      {/* Faixa institucional Uninter */}
      <div className="bg-[#003A70] text-white">
        <div className="mx-auto flex max-w-[460px] items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5B800] text-base font-bold text-[#003A70]">
              U
            </div>
            <div>
              <p className="text-sm font-bold leading-tight tracking-wide">
                {POLO_INFO.brand}
              </p>
              <p className="text-xs text-white/80">{POLO_INFO.poloName}</p>
            </div>
          </div>

          <a
            href={POLO_INFO.univirtusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#F5B800]" />
            Univirtus
          </a>
        </div>
        <div className="h-1 w-full bg-[#F5B800]" />
      </div>

      <main className="mx-auto max-w-[460px] px-4 py-5">
        {/* Cabeçalho claro */}
        <header className="mb-4">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Como podemos ajudar hoje?
          </h1>
          <p className="mt-1 text-sm text-slate-600">{POLO_INFO.tagline}</p>
        </header>

        {/* Seletor Candidato vs Aluno */}
        <div
          role="tablist"
          aria-label="Perfil de acesso"
          className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'candidato'}
            onClick={() => setActiveTab('candidato')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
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
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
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
              title="Entrar no Univirtus (AVA)"
              description="Acesse suas aulas, disciplinas, provas, notas, boletos e materiais do curso."
              actionLabel="Acessar Univirtus"
              href={POLO_INFO.univirtusUrl}
              icon={<BookOpen className="h-5 w-5" />}
            />

            <ActionCard
              variant="whatsapp"
              title="Suporte ao aluno no WhatsApp"
              description="Atendimento do polo para provas presenciais, documentos e orientações."
              actionLabel="Falar com a secretaria"
              href={buildWhatsAppUrl(POLO_INFO.whatsappStudentMessage)}
              icon={<MessageCircle className="h-5 w-5" />}
            />
          </section>
        )}

        {/* Bloco fixo de localização e horário do polo */}
        <section
          aria-label="Endereço e horário do polo"
          className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start gap-2.5 text-sm text-slate-800">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#003A70]" />
            <div>
              <p className="font-semibold">Onde fica o polo</p>
              <p className="mt-0.5 text-[13px] text-slate-600">{POLO_INFO.address}</p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-2.5 text-[13px] text-slate-600">
            <Clock className="h-4 w-4 shrink-0 text-[#003A70]" />
            <span>{POLO_INFO.hours}</span>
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
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:text-slate-900"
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
