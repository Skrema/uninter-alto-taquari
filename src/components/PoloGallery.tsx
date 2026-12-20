import { useState } from 'react';
import { Camera, ExternalLink } from 'lucide-react';
import { POLO_INFO, POLO_PHOTOS, type PoloPhoto } from '../data/links';

function GalleryTile({ photo }: { photo: PoloPhoto }) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}${photo.file}`;

  if (failed) {
    return (
      <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-2 text-center">
        <Camera className="h-4 w-4 text-slate-400" />
        <p className="mt-1 text-[11px] font-semibold text-slate-600">
          {photo.caption}
        </p>
        <p className="mt-0.5 text-[10px] text-slate-400">
          public/{photo.file}
        </p>
      </div>
    );
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
      <img
        src={src}
        alt={photo.alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-[4/3] w-full object-cover"
      />
      <figcaption className="bg-white px-2 py-1 text-center text-[11px] font-medium text-slate-700">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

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
          <GalleryTile key={photo.file} photo={photo} />
        ))}
      </div>
    </section>
  );
}

export default PoloGallery;
