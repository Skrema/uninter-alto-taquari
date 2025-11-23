import { useEffect } from 'react';
import LinkCard from './components/LinkCard';
import { links } from './data/links';

function App() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      iframe, [id*="widget"], [class*="widget"], [id*="overlay"], [class*="overlay"] {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://img.freepik.com/fotos-gratis/pico-de-montanha-majestoso-em-paisagem-tranquila-de-inverno-gerada-por-ia_188544-15662.jpg?semt=ais_hybrid&w=740&q=80)',
          filter: 'blur(12px)',
          transform: 'scale(1.1)',
        }}
      />

      <div className="fixed inset-0 bg-black/85" />

      <div className="relative z-10 w-full max-w-[400px]">
        <h1 className="text-5xl font-bold text-white text-center mb-8 tracking-wide">
          LINKS
        </h1>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl">
          <div className="space-y-4">
            {links.map((link, index) => (
              <LinkCard
                key={index}
                title={link.title}
                url={link.url}
                image={link.image}
                borderColor={link.borderColor}
                isPulsing={index === 0}
              />
            ))}
          </div>
        </div>

        <footer className="text-center text-white/80 text-sm mt-6">
          <p>© UNINTER EDUCACIONAL S/A</p>
          <p className="mt-1">@uninter.taquari</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
