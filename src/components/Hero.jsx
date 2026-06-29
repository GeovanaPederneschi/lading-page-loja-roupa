export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background image via Unsplash */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1800&q=85&auto=format&fit=crop"
          alt="Modelo Alma Moda Consciente"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay gradiente */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(26,26,26,0.55) 0%, rgba(26,26,26,0.2) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-20 lg:px-32 max-w-7xl mx-auto">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <p
            className="mb-6 text-xs tracking-[0.35em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(245,239,230,0.7)' }}
          >
            Primavera · Verão 2026
          </p>

          {/* Título principal */}
          <h1
            className="mb-4 leading-none"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              fontWeight: 400,
              color: '#F5EFE6',
              lineHeight: 1.05,
            }}
          >
            Veste quem
            <br />
            <em>você é.</em>
          </h1>

          {/* Subtítulo */}
          <p
            className="mb-10 text-base md:text-lg leading-relaxed max-w-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              color: 'rgba(245,239,230,0.8)',
            }}
          >
            Peças criadas com intenção — para mulheres que escolhem com consciência.
          </p>

          {/* CTA button */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#coleção"
              className="group inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:gap-5"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                backgroundColor: '#C17A5A',
                color: '#F5EFE6',
              }}
            >
              Explorar coleção
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#essência"
              className="inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:opacity-70"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                color: '#F5EFE6',
                border: '1px solid rgba(245,239,230,0.4)',
              }}
            >
              Nossa essência
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ color: 'rgba(245,239,230,0.5)', fontFamily: "'Inter', sans-serif" }}
        >
          Role
        </span>
        <div className="w-px h-12 overflow-hidden" style={{ backgroundColor: 'rgba(245,239,230,0.2)' }}>
          <div
            className="w-full h-1/2 animate-bounce"
            style={{ backgroundColor: 'rgba(245,239,230,0.6)' }}
          />
        </div>
      </div>
    </section>
  )
}
