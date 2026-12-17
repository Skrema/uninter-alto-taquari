import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { COURSE_MODALITIES, buildWhatsAppUrl } from '../data/links';

const POPULAR_COURSES = [
  'Pedagogia',
  'Administração',
  'Educação Física',
  'Engenharia',
  'Sistemas (ADS)',
] as const;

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
      className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-bold text-slate-900">
          Qual curso você procura?
        </h2>
        <span className="rounded-full bg-[#F5B800]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#8A6400]">
          Bolsa e valores
        </span>
      </div>
      <p className="mt-1 text-[13px] text-slate-600">
        Escolha a modalidade e envie direto para o polo no WhatsApp.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {COURSE_MODALITIES.map((item) => {
          const isSelected = modality === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setModality(item)}
              className={`rounded-xl border px-3 py-2 text-left text-[13px] font-semibold transition-all ${
                isSelected
                  ? 'border-[#003A70] bg-[#003A70] text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {POPULAR_COURSES.map((course) => {
          const active = courseInterest === course;
          return (
            <button
              key={course}
              type="button"
              onClick={() => setCourseInterest(active ? '' : course)}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'border-[#003A70] bg-[#003A70]/10 text-[#003A70]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {course}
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
        placeholder="Ou digite outro curso de interesse..."
        className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#003A70] focus:bg-white focus:outline-none"
      />

      <button
        type="submit"
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-4 py-2.5 text-sm font-bold text-[#0F172A] shadow-sm transition-colors hover:bg-[#e5ab00]"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
        Consultar bolsa no WhatsApp
      </button>
    </form>
  );
}

export default CourseQuickForm;
