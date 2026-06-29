const depoimentos = [
  {
    id: 1,
    nome: 'Luísa Mendonça',
    cidade: 'São Paulo, SP',
    foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop&face',
    nota: 5,
    texto:
      'O Blazer Terracota chegou e mudou completamente a minha forma de me vestir. A qualidade do tecido é absurda — parece que vai durar para sempre. Me sinto segura e elegante ao mesmo tempo.',
    peça: 'Blazer Terracota',
  },
  {
    id: 2,
    nome: 'Carolina Fonseca',
    cidade: 'Florianópolis, SC',
    foto: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80&auto=format&fit=crop&face',
    nota: 5,
    texto:
      'Finalmente uma marca que faz o que promete. O algodão orgânico realmente faz diferença — minha pele agradece. Comprei 3 peças de uma vez e ainda uso todas com frequência.',
    peça: 'Coleção Básicos',
  },
  {
    id: 3,
    nome: 'Amanda Vasconcelos',
    cidade: 'Recife, PE',
    foto: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=200&q=80&auto=format&fit=crop&face',
    nota: 5,
    texto:
      'O vestido de linho é perfeito para o calor do Nordeste. Leve, elegante e chega com aquele cartão sobre a produção que mostra quem fez a peça. Me emocionei!',
    peça: 'Vestido Linho Natural',
  },
]

function Stars({ nota }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          style={{ color: i < nota ? '#C17A5A' : 'rgba(26,26,26,0.2)', fontSize: '14px' }}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function Depoimentos() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20" style={{ backgroundColor: '#F5EFE6' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="mb-3 text-xs tracking-[0.35em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", color: '#C17A5A', fontWeight: 500 }}
          >
            Quem veste Alma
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
            Histórias reais,
            <em> escolhas reais.</em>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {depoimentos.map((dep, i) => (
            <div
              key={dep.id}
              className="flex flex-col p-8 transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: i % 2 === 1 ? '#1A1A1A' : '#FAF7F2' }}
            >
              {/* Stars */}
              <Stars nota={dep.nota} />

              {/* Texto */}
              <p
                className="mt-5 mb-8 flex-1 leading-relaxed"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1rem',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: i % 2 === 1 ? 'rgba(245,239,230,0.85)' : '#1A1A1A',
                  lineHeight: 1.75,
                }}
              >
                "{dep.texto}"
              </p>

              {/* Peça */}
              <p
                className="mb-6 text-[10px] tracking-[0.25em] uppercase"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: '#C17A5A',
                  fontWeight: 500,
                }}
              >
                {dep.peça}
              </p>

              {/* Autora */}
              <div className="flex items-center gap-3 pt-6" style={{ borderTop: i % 2 === 1 ? '1px solid rgba(245,239,230,0.15)' : '1px solid rgba(26,26,26,0.1)' }}>
                <img
                  src={dep.foto}
                  alt={dep.nome}
                  className="w-10 h-10 rounded-full object-cover object-top"
                />
                <div>
                  <p
                    className="text-sm"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      color: i % 2 === 1 ? '#F5EFE6' : '#1A1A1A',
                    }}
                  >
                    {dep.nome}
                  </p>
                  <p
                    className="text-xs"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 300,
                      color: i % 2 === 1 ? 'rgba(245,239,230,0.5)' : 'rgba(26,26,26,0.45)',
                    }}
                  >
                    {dep.cidade}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
