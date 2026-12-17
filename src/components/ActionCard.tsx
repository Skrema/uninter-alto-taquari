import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface ActionCardProps {
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  icon: ReactNode;
  variant?: 'primary' | 'whatsapp' | 'default';
}

function ActionCard({
  title,
  description,
  actionLabel,
  href,
  icon,
  variant = 'default',
}: ActionCardProps) {
  const cardClasses =
    variant === 'primary'
      ? 'bg-[#003A70] border-[#003A70] text-white hover:bg-[#002F5C]'
      : variant === 'whatsapp'
        ? 'bg-[#166534] border-[#166534] text-white hover:bg-[#14532D]'
        : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300 hover:bg-slate-50/70';

  const iconClasses =
    variant === 'default'
      ? 'bg-slate-100 text-[#003A70]'
      : 'bg-white/15 text-white';

  const descClasses =
    variant === 'default' ? 'text-slate-600' : 'text-white/85';

  const actionClasses =
    variant === 'default' ? 'text-[#003A70]' : 'text-[#F5B800]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-start gap-3.5 rounded-2xl border p-4 transition-colors shadow-sm ${cardClasses}`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClasses}`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="text-[15px] font-semibold leading-snug">{title}</h2>
        <p className={`mt-1 text-[13px] leading-relaxed ${descClasses}`}>
          {description}
        </p>
        <span
          className={`mt-2.5 inline-flex items-center gap-1 text-[13px] font-semibold ${actionClasses}`}
        >
          {actionLabel}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}

export default ActionCard;
