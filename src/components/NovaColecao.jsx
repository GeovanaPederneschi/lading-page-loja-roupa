import { useState } from 'react'

const produtos = [
  {
    id: 1,
    nome: 'Blazer Terracota',
    preco: 'R$ 389',
    categoria: 'Blazers',
    look1: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80&auto=format&fit=crop',
    look2: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80&auto=format&fit=crop',
    destaque: true,
  },
  {
    id: 2,
    nome: 'Vestido Linho Natural',
    preco: 'R$ 298',
    categoria: 'Vestidos',
    look1: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80&auto=format&fit=crop',
    look2: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&auto=format&fit=crop',
    destaque: false,
  },
  {
    id: 3,
    nome: 'Calça Wide Areia',
    preco: 'R$ 249',
    categoria: 'Calças',
    look1: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop',
    look2: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80&auto=format&fit=crop',
    destaque: false,
  },
  {
    id: 4,
    nome: 'Camisa Algodão Orgânico',
    preco: 'R$ 179',
    categoria: 'Camisas',
    look1: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80&auto=format&fit=crop',
    look2: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80&auto=format&fit=crop',
    destaque: false,
  },
]

function ProdutoCard({ produto, className }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`group relative overflow-hidden cursor-pointer ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Imagens com hover swap */}
      <div className="relative overflow-hidden w-full h-full">
        <img
          src={produto.look1}
          alt={produto.nome}
          className="w-full h-full object-cover transition-all duration-700"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)', opacity: hovered ? 0 : 1 }}
        />
        <img
          src={produto.look2}
          alt={`${produto.nome} — look 2`}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1.02)', opacity: hovered ? 1 : 0 }}
        />

        {/* Overlay on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(to top, rgba(26,26,26,0.5) 0%, transparent 50%)',
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Badge */}
        {produto.destaque && (
          <span
            className="absolute top-4 left-4 px-3 py-1 text-[10px] tracking-[0.2em] uppercase z-10"
            style={{
              fontFamily: "'Inter', sans-serif",
              backgroundColor: '#C17A5A',
              color: '#F5EFE6',
            }}
          >
            Destaque
          </span>
        )}

        {/* Quick add on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 p-4 z-10 transition-all duration-500"
          style={{ transform: hovered ? 'translateY(0)' : 'translateY(100%)' }}
        >
          <button
            className="w-full py-3 text-xs tracking-[0.2em] uppercase transition-colors duration-300 hover:opacity-85"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              backgroundColor: '#F5EFE6',
              color: '#1A1A1A',
            }}
          >
            Adicionar à sacola
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="pt-4 pb-2">
        <p
          className="text-[10px] tracking-[0.25em] uppercase mb-1"
          style={{ fontFamily: "'Inter', sans-serif", color: '#C17A5A', fontWeight: 500 }}
        >
          {produto.categoria}
        </p>
        <div className="flex items-baseline justify-between">
          <h3
            className="text-base"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#1A1A1A', fontWeight: 400 }}
          >
            {produto.nome}
          </h3>
          <span
            className="text-sm"
            style={{ fontFamily: "'Inter', sans-serif", color: '#1A1A1A', fontWeight: 400 }}
          >
            {produto.preco}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function NovaColecao() {
  return (
    <section id="coleção" className="py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <p
            className="mb-3 text-xs tracking-[0.35em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", color: '#C17A5A', fontWeight: 500 }}
          >
            Nova coleção
          </p>
          <h2
            className="leading-none"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 400,
              color: '#1A1A1A',
              lineHeight: 1.1,
            }}
          >
            Peças que
            <br />
            <em>definem você.</em>
          </h2>
        </div>
        <a
          href="#"
          className="self-start md:self-auto text-xs tracking-[0.2em] uppercase pb-px transition-colors duration-300 hover:opacity-60"
          style={{
            fontFamily: "'Inter', sans-serif",
            color: '#1A1A1A',
            borderBottom: '1px solid #1A1A1A',
            fontWeight: 400,
          }}
        >
          Ver tudo →
        </a>
      </div>

      {/* Grid assimétrico */}
      <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6 auto-rows-auto">
        {/* Peça 1 — grande, à esquerda */}
        <ProdutoCard
          produto={produtos[0]}
          className="col-span-2 lg:col-span-5 lg:row-span-2 h-[420px] lg:h-[680px]"
        />

        {/* Peça 2 — topo direita */}
        <ProdutoCard
          produto={produtos[1]}
          className="col-span-1 lg:col-span-4 h-[240px] lg:h-[320px]"
        />

        {/* Peça 3 — meio direita */}
        <ProdutoCard
          produto={produtos[2]}
          className="col-span-1 lg:col-span-3 h-[240px] lg:h-[320px]"
        />

        {/* Peça 4 — baixo direita, mais larga */}
        <ProdutoCard
          produto={produtos[3]}
          className="col-span-2 lg:col-span-7 h-[240px] lg:h-[320px]"
        />
      </div>
    </section>
  )
}
