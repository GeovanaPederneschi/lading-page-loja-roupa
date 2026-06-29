import { useState } from 'react'

export default function CTANewsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section
      id="contato"
      className="relative overflow-hidden py-28 md:py-40"
      style={{ backgroundColor: '#C17A5A' }}
    >
      {/* Fundo decorativo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <p
          className="absolute -top-8 -left-4 select-none opacity-5 leading-none"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(8rem, 20vw, 18rem)',
            fontWeight: 700,
            color: '#1A1A1A',
            letterSpacing: '-0.05em',
          }}
        >
          alma
        </p>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <p
          className="mb-5 text-xs tracking-[0.35em] uppercase"
          style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(245,239,230,0.7)', fontWeight: 500 }}
        >
          Oferta exclusiva
        </p>

        <h2
          className="mb-4 leading-tight"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 400,
            color: '#F5EFE6',
            lineHeight: 1.1,
          }}
        >
          15% off na
          <br />
          <em>sua primeira compra.</em>
        </h2>

        <p
          className="mb-10"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: '1rem',
            color: 'rgba(245,239,230,0.8)',
            lineHeight: 1.7,
          }}
        >
          Cadastre seu email e receba o cupom imediatamente.
          <br />
          Sem spam — só o que vale a pena.
        </p>

        {submitted ? (
          <div
            className="px-8 py-6"
            style={{ backgroundColor: 'rgba(245,239,230,0.15)', border: '1px solid rgba(245,239,230,0.3)' }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '1.2rem',
                fontStyle: 'italic',
                color: '#F5EFE6',
              }}
            >
              Perfeito! Verifique seu email.
            </p>
            <p
              className="mt-2 text-sm"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, color: 'rgba(245,239,230,0.7)' }}
            >
              Seu cupom ALMA15 chegou.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
              className="flex-1 px-6 py-4 outline-none text-sm placeholder:opacity-50"
              style={{
                fontFamily: "'Inter', sans-serif",
                backgroundColor: 'rgba(245,239,230,0.15)',
                color: '#F5EFE6',
                border: '1px solid rgba(245,239,230,0.4)',
                borderRight: 'none',
              }}
            />
            <button
              type="submit"
              className="px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:opacity-85 whitespace-nowrap"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                backgroundColor: '#1A1A1A',
                color: '#F5EFE6',
              }}
            >
              Quero meu desconto
            </button>
          </form>
        )}

        <p
          className="mt-5 text-xs"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            color: 'rgba(245,239,230,0.5)',
          }}
        >
          Ao se cadastrar, você concorda com nossa política de privacidade.
          Cancele quando quiser.
        </p>
      </div>
    </section>
  )
}
