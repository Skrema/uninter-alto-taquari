import { useState, type FormEvent } from 'react';
import { MessageCircle, TrendingUp } from 'lucide-react';
import { COURSE_MODALITIES, buildWhatsAppUrl } from '../data/links';
import { trackClick } from '../utils/analytics';

type Modality = (typeof COURSE_MODALITIES)[number];

const TRENDING_BY_MODALITY: Record<Modality, readonly string[]> = {
  'Graduação EAD e Semipresencial': [
    'Pedagogia',
    'Administração',
    'Agronomia',
    'Educação Física',
    'Sistemas (ADS)',
  ],
  'Pós-Graduação 100% EAD': [
    'MBA em Agronegócio',
    'Gestão Escolar',
    'Psicopedagogia',
    'Gestão de Pessoas',
    'Segurança do Trabalho',
  ],
  'Curso Técnico': [
    'Enfermagem',
    'Agropecuária',
    'Segurança do Trabalho',
    'Administração',
    'Logística',
  ],
  Profissionalizante: [
    'Auxiliar Administrativo',
    'Marketing Digital',
    'Gestão Financeira',
    'Excel Avançado',
    'Atendimento ao Cliente',
  ],
};

function CourseQuickForm() {
  const [modality, setModality] = useState<Modality>(COURSE_MODALITIES[0]);
  const [courseInterest, setCourseInterest] = useState('');

  const trendingCourses = TRENDING_BY_MODALITY[modality];

  const handleModalityChange = (nextModality: Modality) => {
    setModality(nextModality);
    if (TRENDING_BY_MODALITY[modality].includes(courseInterest)) {
      setCourseInterest('');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedCourse = courseInterest.trim();
    const message = cleanedCourse
      ? `Olá! Vim pelo Instagram e tenho interesse em ${modality} na área/curso de "${cleanedCourse}" pela Uninter Alto Taquari. Gostaria de consultar valores.`
      : `Olá! Vim pelo Instagram e gostaria de consultar valores para ${modality} na Uninter Alto Taquari.`;

    const url = buildWhatsAppUrl(message);
    trackClick('consulta_curso', url);
    window.open(url, '_blank', 'noopener,noreferrer');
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
          Valores no WhatsApp
        </span>
      </div>
      <p className="mt-1 text-[13px] text-slate-600">
        Escolha a modalidade e envie direto para o polo.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {COURSE_MODALITIES.map((item) => {
          const isSelected = modality === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => handleModalityChange(item)}
              className={`rounded-xl border px-3 py-2 text-left text-[12px] font-semibold leading-snug transition-all ${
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

      <div className="mt-3.5">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <TrendingUp className="h-3.5 w-3.5 text-[#003A70]" />
          <span>Cursos em alta</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {trendingCourses.map((course) => {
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
        Consultar valores no WhatsApp
      </button>
    </form>
  );
}

export default CourseQuickForm;
