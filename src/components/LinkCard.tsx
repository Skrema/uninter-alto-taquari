interface LinkCardProps {
  title: string;
  url: string;
  image: string;
  borderColor: string;
  isPulsing?: boolean;
}

function LinkCard({ title, url, image, borderColor, isPulsing = false }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`block rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-2xl ${
        isPulsing ? 'animate-pulse' : ''
      }`}
      style={{
        borderWidth: '4px',
        borderStyle: 'solid',
        borderColor: borderColor,
      }}
    >
      <div className="relative w-full" style={{ aspectRatio: '1024/572' }}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4">
          <h2 className="text-white font-bold text-lg drop-shadow-lg">
            {title}
          </h2>
        </div>
      </div>
    </a>
  );
}

export default LinkCard;
