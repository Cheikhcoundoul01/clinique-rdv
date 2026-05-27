'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Correction ici : suppression du ": React.FormEvent"
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const res = await signIn('credentials', {
      redirect: false,
      email: form.email,
      password: form.password,
    })
    setLoading(false)
    if (res?.ok) router.push('/dashboard')
    else setError('Email ou mot de passe incorrect')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #f0fdf4 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', position: 'relative', overflow: 'hidden'
    }}>
      {/* Cercles déco */}
      <div style={{
        position: 'absolute', width: '400px', height: '400px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.1)',
        top: '-80px', right: '-80px'
      }} />
      <div style={{
        position: 'absolute', width: '250px', height: '250px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.05)',
        bottom: '-40px', left: '-40px'
      }} />

      <div style={{
        background: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(34,197,94,0.2)',
        borderRadius: '24px',
        padding: '3rem', width: '100%', maxWidth: '420px',
        boxShadow: '0 25px 50px rgba(22,101,52,0.1)',
        zIndex: 1
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' }}>
          <div style={{
            width: '40px', height: '40px',
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            borderRadius: '10px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '18px',
            boxShadow: '0 0 20px rgba(34,197,94,0.3)'
          }}>➕</div>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontSize: '1.4rem',
            fontWeight: 800, color: '#14532d'
          }}>CareConnect</span>
        </div>

        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontSize: '1.8rem',
          fontWeight: 700, color: '#14532d', marginBottom: '0.5rem'
        }}>Bon retour 👋</h1>
        <p style={{ color: '#166534', opacity: 0.7, marginBottom: '2rem', fontSize: '0.95rem' }}>
          Connectez-vous à votre espace santé
        </p>

        {error && (
          <div style={{
            background: '#fee2e2', border: '1px solid #fecaca',
            borderRadius: '10px', padding: '0.75rem 1rem',
            color: '#991b1b', marginBottom: '1.5rem', fontSize: '0.9rem'
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div>
            <label style={{ color: '#14532d', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', display: 'block' }}>Email</label>
            <input type="email" placeholder="votre@email.com"
              value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              required style={{
                width: '100%', background: 'white',
                border: '1px solid #d1fae5', borderRadius: '12px',
                padding: '0.85rem 1rem', color: '#14532d', fontSize: '0.95rem',
                outline: 'none', boxSizing: 'border-box'
              }} />
          </div>
          <div>
            <label style={{ color: '#14532d', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', display: 'block' }}>Mot de passe</label>
            <input type="password" placeholder="••••••••"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})}
              required style={{
                width: '100%', background: 'white',
                border: '1px solid #d1fae5', borderRadius: '12px',
                padding: '0.85rem 1rem', color: '#14532d', fontSize: '0.95rem',
                outline: 'none', boxSizing: 'border-box'
              }} />
          </div>

          <button type="submit" disabled={loading} style={{
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            color: 'white', border: 'none', padding: '1rem',
            borderRadius: '12px', fontSize: '1rem', fontWeight: 600,
            cursor: 'pointer', marginTop: '0.5rem',
            boxShadow: '0 10px 20px rgba(34,197,94,0.2)',
            opacity: loading ? 0.7 : 1
          }}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#166534', fontSize: '0.9rem', opacity: 0.8 }}>
          Pas de compte ?{' '}
          <a href="/register" style={{ color: '#16a34a', fontWeight: 700, textDecoration: 'none' }}>
            S'inscrire
          </a>
        </p>
      </div>
    </div>
  )
}