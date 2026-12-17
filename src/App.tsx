import { useState } from 'react';
import { Check, Clock, Copy, Instagram, MapPin } from 'lucide-react';
import BannerCard from './components/BannerCard';
import CourseQuickForm from './components/CourseQuickForm';
import { MAIN_BANNERS, POLO_INFO, STUDENT_BANNER } from './data/links';

function App() {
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
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#001B38] via-[#002952] to-[#001429] px-4 py-6 sm:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(245,184,0,0.14),_transparent_55%)]"
      />

      <main className="relative z-10 mx-auto w-full max-w-[440px]">
        <header className="mb-6 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#F5B800]/40 bg-[#F5B800]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFE082]">
            Polo Oficial • {POLO_INFO.cityState}
          </div>

          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {POLO_INFO.brand}{' '}
            <span className="text-[#F5B800]">{POLO_INFO.poloName}</span>
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-white/80">
            {POLO_INFO.tagline}
          </p>

          <div className="mt-4 flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-white/85">
            <div className="flex items-center gap-1.5 text-center">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5B800]" />
              <span>{POLO_INFO.address}</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/75">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#F5B800]" />
              <span>{POLO_INFO.hours}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/90 transition-colors hover:bg-white/20"
            >
              {copiedAddress ? (
                <>
                  <Check className="h-3 w-3 text-[#25D366]" />
                  Endereço copiado!
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copiar endereço
                </>
              )}
            </button>
          </div>
        </header>

        <section aria-label="Atendimento e Matrículas" className="space-y-3.5">
          <BannerCard banner={MAIN_BANNERS[0]} />
          <CourseQuickForm />
          {MAIN_BANNERS.slice(1).map((banner) => (
            <BannerCard key={banner.id} banner={banner} />
          ))}
        </section>

        <section aria-label="Área do Aluno" className="mt-6">
          <div className="mb-2.5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/15" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/60">
              Já sou aluno
            </span>
            <div className="h-px flex-1 bg-white/15" />
          </div>
          <BannerCard banner={STUDENT_BANNER} />
        </section>

        <footer className="mt-8 pb-4 text-center text-xs text-white/65">
          <a
            href={POLO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
          >
            <Instagram className="h-3.5 w-3.5 text-[#F5B800]" />
            {POLO_INFO.instagramHandle}
          </a>
          <p className="mt-3">© UNINTER EDUCACIONAL S/A • {POLO_INFO.poloName}</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
