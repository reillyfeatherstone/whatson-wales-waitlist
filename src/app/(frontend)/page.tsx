import Logo from '@/components/Logo'
import { Suspense } from 'react'

export default function Page() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '3rem 1.5rem',
      }}
    >
      <div>
        <header className="flex py-10">
          <Suspense fallback={null}>
            <Logo />
          </Suspense>
        </header>
      </div>

      <h1
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          fontWeight: 400,
          margin: '0 0 1.25rem',
          lineHeight: 1.2,
        }}
      >
        Something exciting
        <br />
        is on its way
      </h1>

      <p
        style={{
          fontSize: 15,
          color: '#666',
          maxWidth: 380,
          lineHeight: 1.7,
          margin: '0 auto 2.5rem',
        }}
      >
        A single place to discover theatre across Wales.
      </p>

      <span
        style={{
          display: 'inline-block',
          fontSize: 11,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#fff',
          background: '#1a6b4a',
          padding: '6px 16px',
          borderRadius: 2,
        }}
      >
        In Development
      </span>

      <p
        style={{
          marginTop: '4rem',
          fontSize: 12,
          color: '#999',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        © What&apos;s On Cymru | Wales
      </p>
    </main>
  )
}
