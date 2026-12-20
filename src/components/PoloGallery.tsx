import { Camera, ExternalLink } from 'lucide-react';
import { POLO_INFO, POLO_PHOTOS } from '../data/links';

function PoloGallery() {
  return (
    <section
      aria-label="Conheça o polo"
      className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Camera className="h-4 w-4 text-[#003A70]" />
          <h2 className="text-[15px] font-bold text-slate-900">
            Conheça o polo
          </h2>
        </div>

        <a
          href={POLO_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#003A70] hover:underline"
        >
          Ver no Google
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {POLO_PHOTOS.map((photo) => (
          <figure
            key={photo.caption}
            className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="bg-white px-2 py-1 text-center text-[11px] font-medium text-slate-700">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default PoloGallery;
