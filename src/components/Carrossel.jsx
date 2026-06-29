import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

const looks = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80&auto=format&fit=crop',
    titulo: 'Look Atemporal',
    tags: ['Blazer Terracota', 'Calça Wide Areia', 'Brincos Dourados'],
    total: 'R$ 638',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80&auto=format&fit=crop',
    titulo: 'Look Editorial',
    tags: ['Vestido Linho Natural', 'Sandália Bege', 'Colar Fio'],
    total: 'R$ 416',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80&auto=format&fit=crop',
    titulo: 'Look Casual Chic',
    tags: ['Camisa Orgânica', 'Saia Midi', 'Bolsa Palha'],
    total: 'R$ 347',
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80&auto=format&fit=crop',
    titulo: 'Look Noite',
    tags: ['Top Seda', 'Calça Palazzo', 'Mule Dourado'],
    total: 'R$ 512',
  },
]

export default function Carrossel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', skipSnaps: false })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState([])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    setScrollSnaps(emblaApi.scrollSnapList())
    onSelect()
    emblaApi.on('select', onSelect)
    return () => emblaApi.off('select', onSelect)
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])
  const scrollTo = useCallback((i) => emblaApi && emblaApi.scrollTo(i), [emblaApi])

  return (
    <section id="looks" className="py-24 md:py-36 overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p
              className="mb-3 text-xs tracking-[0.35em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif", color: '#C17A5A', fontWeight: 500 }}
            >
              Looks completos
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                fontWeight: 400,
                color: '#1A1A1A',
                lineHeight: 1.1,
              }}
            >
              Use do seu jeito,
              <br />
              <em>inspire do nosso.</em>
            </h2>
          </div>
          {/* Setas */}
          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 flex items-center justify-center transition-all duration-300 hover:opacity-70"
              style={{ border: '1px solid #1A1A1A', color: '#1A1A1A' }}
              aria-label="Anterior"
            >
              ←
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 flex items-center justify-center transition-all duration-300 hover:opacity-70"
              style={{ border: '1px solid #1A1A1A', color: '#1A1A1A' }}
              aria-label="Próximo"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Carrossel */}
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-5 pl-6 md:pl-12 lg:pl-20">
          {looks.map((look) => (
            <div
              key={look.id}
              className="flex-none group cursor-pointer"
              style={{ width: 'clamp(280px, 38vw, 480px)' }}
            >
              {/* Imagem */}
              <div className="relative overflow-hidden mb-5" style={{ aspectRatio: '3/4' }}>
                <img
                  src={look.img}
                  alt={look.titulo}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay com tags ao hover */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-5 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(to top, rgba(26,26,26,0.75) 0%, transparent 50%)' }}
                >
                  <div className="flex flex-wrap gap-2">
                    {look.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-[10px] tracking-[0.1em] uppercase"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          backgroundColor: 'rgba(245,239,230,0.9)',
                          color: '#1A1A1A',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="flex items-baseline justify-between">
                <div>
                  <h3
                    className="mb-1 text-lg"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: 400,
                      color: '#1A1A1A',
                    }}
                  >
                    {look.titulo}
                  </h3>
                  <p
                    className="text-xs tracking-wide"
                    style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(26,26,26,0.5)', fontWeight: 300 }}
                  >
                    {look.tags.length} peças no look
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className="text-xs mb-0.5"
                    style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(26,26,26,0.4)', fontWeight: 300 }}
                  >
                    total
                  </p>
                  <p
                    className="text-base"
                    style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, color: '#1A1A1A' }}
                  >
                    {look.total}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-10">
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className="transition-all duration-300"
            style={{
              width: i === selectedIndex ? '28px' : '8px',
              height: '3px',
              backgroundColor: i === selectedIndex ? '#C17A5A' : 'rgba(26,26,26,0.2)',
            }}
            aria-label={`Ir para look ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
