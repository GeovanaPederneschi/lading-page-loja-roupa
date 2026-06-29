export default function Essencia() {
  return (
    <section
      id="essência"
      className="py-24 md:py-36"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid md:grid-cols-2 gap-16 items-center">
        {/* Texto */}
        <div className="order-2 md:order-1">
          <p
            className="mb-6 text-xs tracking-[0.35em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", color: '#C17A5A', fontWeight: 500 }}
          >
            Nossa essência
          </p>

          <h2
            className="mb-8 leading-tight"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
              fontWeight: 400,
              color: '#F5EFE6',
              lineHeight: 1.2,
            }}
          >
            Moda que respeita
            <br />
            <em>a terra e quem a veste.</em>
          </h2>

          <div className="space-y-5 mb-10">
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: '1rem',
                lineHeight: 1.8,
                color: 'rgba(245,239,230,0.75)',
              }}
            >
              A Alma nasceu da crença de que beleza e responsabilidade caminham
              juntas. Cada peça é desenvolvida com tecidos certificados, processos
              de baixo impacto e parcerias com ateliês locais que valorizam
              quem produz.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: '1rem',
                lineHeight: 1.8,
                color: 'rgba(245,239,230,0.75)',
              }}
            >
              Acreditamos que uma roupa bem feita dura mais, conta uma história
              e transforma quem a usa — sem deixar resíduos pelo caminho.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            {[
              { num: '100%', label: 'Algodão orgânico' },
              { num: '0', label: 'Poliéster virgem' },
              { num: '3×', label: 'Salário mínimo' },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="mb-1"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: '1.75rem',
                    fontWeight: 400,
                    color: '#C17A5A',
                    lineHeight: 1,
                  }}
                >
                  {stat.num}
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.7rem',
                    fontWeight: 400,
                    color: 'rgba(245,239,230,0.5)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:opacity-80"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              color: '#F5EFE6',
              border: '1px solid rgba(245,239,230,0.3)',
            }}
          >
            Nosso manifesto
            <span>→</span>
          </a>
        </div>

        {/* Imagem editorial */}
        <div className="order-1 md:order-2 relative">
          <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=85&auto=format&fit=crop"
              alt="Produção consciente Alma"
              className="w-full h-full object-cover"
            />
            {/* Decorative border */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ border: '1px solid rgba(193,122,90,0.3)' }}
            />
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-5 -left-5 md:-left-10 px-6 py-5 hidden md:block"
            style={{ backgroundColor: '#C17A5A' }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '0.85rem',
                fontStyle: 'italic',
                color: '#F5EFE6',
                lineHeight: 1.4,
                maxWidth: '140px',
              }}
            >
              "Cada costura,
              <br />
              uma escolha."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
