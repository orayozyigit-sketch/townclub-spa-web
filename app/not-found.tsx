import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <h2>404 - Sayfa Bulunamadı</h2>
      <p>Aradığınız sayfa mevcut değil.</p>
      <Link 
        href="/"
        style={{
          marginTop: '1rem',
          padding: '0.75rem 1.5rem',
          background: 'var(--accent)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '5px'
        }}
      >
        Ana Sayfaya Dön
      </Link>
    </div>
  )
}





