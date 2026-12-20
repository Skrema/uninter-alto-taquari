import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface ActionCardProps {
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  icon: ReactNode;
  variant?: 'primary' | 'whatsapp' | 'default';
  details?: string[];
  onTrack?: () => void;
}

function ActionCard({
  title,
  description,
  actionLabel,
  href,
  icon,
  variant = 'default',
  details,
  onTrack,
}: ActionCardProps) {
  const cardClasses =
    variant === 'primary'
      ? 'bg-[#003A70] border-[#003A70] text-white shadow-md shadow-[#003A70]/15 hover:bg-[#003261]'
      : variant === 'whatsapp'
        ? 'bg-[#15803D] border-[#15803D] text-white shadow-md shadow-emerald-900/15 hover:bg-[#166534]'
        : 'bg-white border-slate-200/90 text-slate-900 shadow-sm hover:border-slate-300 hover:shadow-md';

  const iconClasses =
    variant === 'default'
      ? 'bg-[#003A70]/[0.07] text-[#003A70]'
      : 'bg-white/15 text-white';

  const descClasses =
    variant === 'default' ? 'text-slate-600' : 'text-white/85';

  const actionClasses =
    variant === 'default'
      ? 'bg-slate-100 text-[#003A70] group-hover:bg-[#003A70] group-hover:text-white'
      : 'bg-white/15 text-[#F5B800] group-hover:bg-white/25';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onTrack}
      className={`group flex items-start gap-3.5 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${cardClasses}`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${iconClasses}`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="text-[15px] font-bold leading-snug">{title}</h2>
        <p className={`mt-1 text-[13px] leading-relaxed ${descClasses}`}>
          {description}
        </p>
        {details && details.length > 0 && (
          <ul
            className={`mt-2 space-y-1 rounded-xl px-3 py-2 text-xs leading-relaxed ${
              variant === 'default'
                ? 'bg-amber-50 text-slate-700 border border-amber-200/80'
                : 'bg-white/10 text-white/90'
            }`}
          >
            {details.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <span
          className={`mt-3 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${actionClasses}`}
        >
          {actionLabel}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}

export default ActionCard;
