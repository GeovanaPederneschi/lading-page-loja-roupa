import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(245,239,230,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(193,122,90,0.15)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col leading-none group">
          <span
            className="text-2xl tracking-widest transition-colors duration-300"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: scrolled ? '#1A1A1A' : '#F5EFE6',
              fontStyle: 'italic',
            }}
          >
            alma
          </span>
          <span
            className="text-[9px] tracking-[0.3em] uppercase transition-colors duration-300"
            style={{ color: scrolled ? '#C17A5A' : 'rgba(245,239,230,0.75)' }}
          >
            moda consciente
          </span>
        </a>

        {/* Nav links desktop */}
        <nav className="hidden md:flex items-center gap-10">
          {['Coleção', 'Essência', 'Looks', 'Contato'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm tracking-widest uppercase transition-colors duration-300 hover:opacity-70"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                letterSpacing: '0.12em',
                color: scrolled ? '#1A1A1A' : '#F5EFE6',
              }}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-5">
          <button
            className="text-sm tracking-widest uppercase transition-all duration-300 hover:opacity-70"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: scrolled ? '#1A1A1A' : '#F5EFE6',
              fontWeight: 400,
            }}
          >
            Entrar
          </button>
          <button
            className="px-5 py-2.5 text-xs tracking-widest uppercase transition-all duration-300 hover:opacity-85"
            style={{
              fontFamily: "'Inter', sans-serif",
              backgroundColor: '#C17A5A',
              color: '#F5EFE6',
              fontWeight: 500,
            }}
          >
            Sacola (0)
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: scrolled ? '#1A1A1A' : '#F5EFE6',
              transform: menuOpen ? 'translateY(7px) rotate(45deg)' : '',
            }}
          />
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: scrolled ? '#1A1A1A' : '#F5EFE6',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: scrolled ? '#1A1A1A' : '#F5EFE6',
              transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : '',
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{
          maxHeight: menuOpen ? '280px' : '0',
          backgroundColor: 'rgba(245,239,230,0.98)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <nav className="flex flex-col px-6 py-6 gap-6 border-t border-terracota/10">
          {['Coleção', 'Essência', 'Looks', 'Contato'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase"
              style={{ fontFamily: "'Inter', sans-serif", color: '#1A1A1A' }}
            >
              {item}
            </a>
          ))}
          <button
            className="mt-2 px-5 py-3 text-xs tracking-widest uppercase self-start"
            style={{ backgroundColor: '#C17A5A', color: '#F5EFE6', fontFamily: "'Inter', sans-serif" }}
          >
            Sacola (0)
          </button>
        </nav>
      </div>
    </header>
  )
}
