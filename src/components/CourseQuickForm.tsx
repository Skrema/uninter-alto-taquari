import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { COURSE_MODALITIES, buildWhatsAppUrl } from '../data/links';

function CourseQuickForm() {
  const [modality, setModality] = useState<string>(COURSE_MODALITIES[0]);
  const [courseInterest, setCourseInterest] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedCourse = courseInterest.trim();
    const message = cleanedCourse
      ? `Olá! Vim pelo Instagram e tenho interesse em ${modality} na área/curso de "${cleanedCourse}" pela Uninter Alto Taquari.`
      : `Olá! Vim pelo Instagram e gostaria de saber valores e bolsas para ${modality} na Uninter Alto Taquari.`;

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <h2 className="text-[15px] font-semibold text-slate-900">
        Qual curso você procura?
      </h2>
      <p className="mt-0.5 text-[13px] text-slate-600">
        Escolha a modalidade e envie sua dúvida direto para o polo.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {COURSE_MODALITIES.map((item) => {
          const isSelected = modality === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setModality(item)}
              className={`rounded-xl border px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                isSelected
                  ? 'border-[#003A70] bg-[#003A70] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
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
        placeholder="Digite o curso (ex.: Pedagogia, Administração...)"
        className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#003A70] focus:bg-white focus:outline-none"
      />

      <button
        type="submit"
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#e5ab00]"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2} />
        Consultar bolsa no WhatsApp
      </button>
    </form>
  );
}

export default CourseQuickForm;
