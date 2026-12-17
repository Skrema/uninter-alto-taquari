import { useState, type FormEvent } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { COURSE_MODALITIES, buildWhatsAppUrl } from '../data/links';

function CourseQuickForm() {
  const [modality, setModality] = useState<string>(COURSE_MODALITIES[0]);
  const [courseInterest, setCourseInterest] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedCourse = courseInterest.trim();
    const message = cleanedCourse
      ? `Olá! Vim pelo Instagram e tenho interesse em ${modality} na área/curso de "${cleanedCourse}" pela Uninter Alto Taquari.`
      : `Olá! Vim pelo Instagram e gostaria de saber sobre bolsas e valores para ${modality} na Uninter Alto Taquari.`;

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:p-5 backdrop-blur-md"
    >
      <div className="flex items-center gap-2 text-[#F5B800]">
        <Sparkles className="h-4 w-4 shrink-0" />
        <span className="text-xs font-bold uppercase tracking-wider">
          Consulta rápida de bolsa
        </span>
      </div>

      <h2 className="mt-1 text-base font-bold text-white">
        Qual curso você procura?
      </h2>
      <p className="mt-0.5 text-xs text-white/75">
        Selecione a modalidade e envie sua dúvida direto para o polo no WhatsApp.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {COURSE_MODALITIES.map((item) => {
          const isSelected = modality === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setModality(item)}
              className={`rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                isSelected
                  ? 'border-[#F5B800] bg-[#F5B800]/20 text-white'
                  : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:text-white'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <label htmlFor="course-interest" className="sr-only">
        Curso ou área de interesse (opcional)
      </label>
      <input
        id="course-interest"
        type="text"
        value={courseInterest}
        onChange={(e) => setCourseInterest(e.target.value)}
        placeholder="Ex.: Pedagogia, Administração, Engenharia..."
        className="mt-3 w-full rounded-xl border border-white/15 bg-[#001429]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#F5B800] focus:outline-none"
      />

      <button
        type="submit"
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-4 py-2.5 text-sm font-bold text-[#002147] shadow-md transition-colors hover:bg-[#ffc71f] active:scale-[0.99]"
      >
        <MessageCircle className="h-4 w-4" />
        Consultar valor no WhatsApp
      </button>
    </form>
  );
}

export default CourseQuickForm;
