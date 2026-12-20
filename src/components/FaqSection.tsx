import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/links';

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="duvidas"
      aria-label="Dúvidas frequentes"
      className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"
    >
      <div className="mb-3 flex items-center gap-2">
        <HelpCircle className="h-4 w-4 text-[#003A70]" />
        <h2 className="text-[15px] font-bold text-slate-900">
          Dúvidas frequentes
        </h2>
      </div>

      <div className="divide-y divide-slate-100">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question} className="py-2.5 first:pt-0 last:pb-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-2 text-left text-[13px] font-semibold text-slate-800 hover:text-[#003A70]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#003A70]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FaqSection;
