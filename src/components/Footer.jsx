export default function Footer() {
  return (
    <footer className="py-16 px-6 md:px-12 lg:px-20" style={{ backgroundColor: '#1A1A1A' }}>
      <div className="max-w-7xl mx-auto">
        {/* Top */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.5rem',
                  fontStyle: 'italic',
                  color: '#F5EFE6',
                }}
              >
                alma
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '9px',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: '#C17A5A',
                }}
              >
                moda consciente
              </p>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                color: 'rgba(245,239,230,0.5)',
              }}
            >
              Roupas criadas com consciência, para mulheres que escolhem com intenção.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: 'Loja',
              links: ['Nova Coleção', 'Bestsellers', 'Sale', 'Looks Completos'],
            },
            {
              title: 'Alma',
              links: ['Nossa essência', 'Manifesto', 'Parceiros', 'Imprensa'],
            },
            {
              title: 'Ajuda',
              links: ['Trocas e devoluções', 'Entrega', 'Tamanhos', 'Contato'],
            },
          ].map((col) => (
            <div key={col.title}>
              <p
                className="mb-5 text-xs tracking-[0.25em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, color: '#F5EFE6' }}
              >
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-300 hover:opacity-100"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 300,
                        color: 'rgba(245,239,230,0.45)',
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(245,239,230,0.1)' }} />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p
            className="text-xs"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              color: 'rgba(245,239,230,0.3)',
            }}
          >
            © 2026 Alma Moda Consciente. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            {['Instagram', 'Pinterest', 'TikTok'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs tracking-widest uppercase transition-all duration-300 hover:opacity-70"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  color: 'rgba(245,239,230,0.4)',
                }}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
