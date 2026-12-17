import {
  ArrowUpRight,
  Award,
  BookOpen,
  GraduationCap,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import type { BannerItem, BannerTone } from '../data/links';

interface BannerCardProps {
  banner: BannerItem;
}

const TONE_STYLES: Record<
  BannerTone,
  {
    container: string;
    badge: string;
    iconBox: string;
    cta: string;
    glow: string;
  }
> = {
  whatsapp: {
    container:
      'bg-gradient-to-br from-[#0F5132] via-[#157347] to-[#0B3B24] border-[#25D366]/60 hover:border-[#25D366]',
    badge: 'bg-[#25D366]/20 text-[#9EF7BD] border border-[#25D366]/40',
    iconBox: 'bg-[#25D366] text-[#062B16]',
    cta: 'bg-[#25D366] text-[#062B16]',
    glow: 'bg-[#25D366]/20',
  },
  enrollment: {
    container:
      'bg-gradient-to-br from-[#003A70] via-[#00509D] to-[#002855] border-[#F5B800]/70 hover:border-[#F5B800]',
    badge: 'bg-[#F5B800]/20 text-[#FFE082] border border-[#F5B800]/40',
    iconBox: 'bg-[#F5B800] text-[#002147]',
    cta: 'bg-[#F5B800] text-[#002147]',
    glow: 'bg-[#F5B800]/15',
  },
  institutional: {
    container:
      'bg-gradient-to-br from-[#0D253F] via-[#123456] to-[#081A2E] border-sky-400/35 hover:border-sky-300/70',
    badge: 'bg-sky-400/15 text-sky-200 border border-sky-300/30',
    iconBox: 'bg-sky-400/20 text-sky-200 border border-sky-300/30',
    cta: 'bg-white/10 text-white',
    glow: 'bg-sky-400/10',
  },
  location: {
    container:
      'bg-gradient-to-br from-[#112A46] via-[#183B61] to-[#0C1F35] border-blue-400/40 hover:border-blue-300/75',
    badge: 'bg-blue-400/15 text-blue-200 border border-blue-300/30',
    iconBox: 'bg-blue-500/25 text-blue-100 border border-blue-300/30',
    cta: 'bg-white/10 text-white',
    glow: 'bg-blue-400/10',
  },
  univirtus: {
    container:
      'bg-gradient-to-br from-[#3D2700] via-[#593A00] to-[#261800] border-amber-400/50 hover:border-amber-300',
    badge: 'bg-amber-400/20 text-amber-200 border border-amber-300/40',
    iconBox: 'bg-amber-400 text-[#261800]',
    cta: 'bg-amber-400/20 text-amber-100 border border-amber-300/40',
    glow: 'bg-amber-400/15',
  },
};

function BannerIcon({ tone }: { tone: BannerTone }) {
  switch (tone) {
    case 'whatsapp':
      return <MessageCircle className="w-6 h-6" strokeWidth={2.2} />;
    case 'enrollment':
      return <GraduationCap className="w-6 h-6" strokeWidth={2.2} />;
    case 'institutional':
      return <Award className="w-6 h-6" strokeWidth={2.2} />;
    case 'location':
      return <MapPin className="w-6 h-6" strokeWidth={2.2} />;
    case 'univirtus':
      return <BookOpen className="w-6 h-6" strokeWidth={2.2} />;
  }
}

function BannerCard({ banner }: BannerCardProps) {
  const styles = TONE_STYLES[banner.tone];

  return (
    <a
      href={banner.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block overflow-hidden rounded-2xl border p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.99] ${styles.container}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl ${styles.glow}`}
      />

      <div className="relative flex items-start gap-3.5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-md ${styles.iconBox}`}
        >
          <BannerIcon tone={banner.tone} />
        </div>

        <div className="min-w-0 flex-1">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${styles.badge}`}
          >
            {banner.badge}
          </span>

          <h2 className="mt-1.5 text-lg font-bold leading-snug text-white">
            {banner.title}
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-white/85">
            {banner.description}
          </p>

          {banner.highlights && banner.highlights.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {banner.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/90"
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          <div className="mt-3.5 flex items-center">
            <span
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-transform duration-200 group-hover:translate-x-0.5 ${styles.cta}`}
            >
              {banner.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

export default BannerCard;
