const fotos = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80&auto=format&fit=crop',
    likes: '2.1k',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80&auto=format&fit=crop',
    likes: '3.4k',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80&auto=format&fit=crop',
    likes: '1.8k',
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80&auto=format&fit=crop',
    likes: '4.2k',
  },
  {
    id: 5,
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80&auto=format&fit=crop',
    likes: '2.7k',
  },
  {
    id: 6,
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80&auto=format&fit=crop',
    likes: '1.5k',
  },
]

export default function Instagram() {
  return (
    <section className="py-24 md:py-32" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Header */}
      <div className="text-center mb-10 px-6">
        <p
          className="mb-3 text-xs tracking-[0.35em] uppercase"
          style={{ fontFamily: "'Inter', sans-serif", color: '#C17A5A', fontWeight: 500 }}
        >
          @alma.modaconsciente
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
            fontWeight: 400,
            color: '#1A1A1A',
            lineHeight: 1.1,
          }}
        >
          Siga nossa jornada
        </h2>
      </div>

      {/* Grid de fotos */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
        {fotos.map((foto) => (
          <div key={foto.id} className="group relative overflow-hidden cursor-pointer" style={{ aspectRatio: '1/1' }}>
            <img
              src={foto.img}
              alt="Instagram Alma"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {/* Overlay */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{ backgroundColor: 'rgba(26,26,26,0.5)' }}
            >
              <div className="text-center">
                <p className="text-lg" style={{ color: '#F5EFE6' }}>♡</p>
                <p
                  className="text-xs tracking-wide mt-1"
                  style={{ fontFamily: "'Inter', sans-serif", color: '#F5EFE6', fontWeight: 400 }}
                >
                  {foto.likes}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Instagram */}
      <div className="text-center mt-10">
        <a
          href="#"
          className="inline-flex items-center gap-3 px-8 py-3.5 text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:opacity-80"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            color: '#1A1A1A',
            border: '1px solid #1A1A1A',
          }}
        >
          Seguir no Instagram
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="5"/>
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </a>
      </div>
    </section>
  )
}
