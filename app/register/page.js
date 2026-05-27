'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Register() {
  const router = useRouter()
  const [form, setForm] = useState({ nom: '', email: '', password: '', role: 'patient' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    // ✅ CORRECTION : on lit le texte brut d'abord pour éviter le crash
    const text = await res.text()
    const data = text ? JSON.parse(text) : {}
    setLoading(false)
    if (res.ok) router.push('/login')
    else setError(data.error || 'Une erreur est survenue')
  }

  // ... reste du code inchangé

  const inputStyle = {
    width: '100%', 
    background: 'white',
    border: '1px solid #d1fae5', 
    borderRadius: '12px',
    padding: '0.85rem 1rem', 
    color: '#14532d', 
    fontSize: '0.95rem',
    outline: 'none', 
    boxSizing: 'border-box',
    fontFamily: "'DM Sans', sans-serif",
    transition: 'border-color 0.2s ease'
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #f0fdf4 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', position: 'relative', overflow: 'hidden'
    }}>
      {/* Animations CSS */}
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.98) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .form-container {
          animation: fadeInScale 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        input:focus, select:focus {
          border-color: #22c55e !important;
          box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.1);
        }
      `}</style>

      {/* Cercles déco */}
      <div style={{
        position: 'absolute', width: '500px', height: '500px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.1)',
        top: '-100px', right: '-100px', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: '300px', height: '300px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.05)',
        bottom: '-50px', left: '-50px', pointerEvents: 'none'
      }} />

      <div className="form-container" style={{
        background: 'rgba(255,255,255,0.85)', 
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(34,197,94,0.2)', 
        borderRadius: '28px',
        padding: '3rem', width: '100%', maxWidth: '440px',
        boxShadow: '0 30px 60px rgba(22,101,52,0.12)',
        zIndex: 1
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem', justifyContent: 'center' }}>
          <div style={{
            width: '42px', height: '42px',
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            borderRadius: '12px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '20px',
            boxShadow: '0 8px 16px rgba(34,197,94,0.3)'
          }}>➕</div>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontSize: '1.6rem',
            fontWeight: 800, color: '#14532d', letterSpacing: '-0.5px'
          }}>CareConnect</span>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontSize: '1.8rem',
            fontWeight: 800, color: '#14532d', marginBottom: '0.5rem'
          }}>Créer un compte 🚀</h1>
          <p style={{ color: '#166534', opacity: 0.6, fontSize: '0.95rem' }}>
            Prêt à transformer votre gestion santé ?
          </p>
        </div>

        {error && (
          <div style={{
            background: '#fee2e2', border: '1px solid #fecaca',
            borderRadius: '12px', padding: '0.85rem 1rem',
            color: '#991b1b', marginBottom: '1.5rem', fontSize: '0.9rem',
            textAlign: 'center', fontWeight: 500
          }}>⚠️ {error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div>
            <label style={{ color: '#14532d', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', display: 'block', marginLeft: '4px' }}>Nom complet</label>
            <input placeholder="Ex: Cheikh Coundoul" value={form.nom}
              onChange={e => setForm({...form, nom: e.target.value})}
              required style={inputStyle} />
          </div>
          
          <div>
            <label style={{ color: '#14532d', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', display: 'block', marginLeft: '4px' }}>Adresse Email</label>
            <input type="email" placeholder="nom@exemple.com" value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              required style={inputStyle} />
          </div>

          <div>
            <label style={{ color: '#14532d', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', display: 'block', marginLeft: '4px' }}>Mot de passe</label>
            <input type="password" placeholder="••••••••" value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              required style={inputStyle} />
          </div>

          <div>
            <label style={{ color: '#14532d', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', display: 'block', marginLeft: '4px' }}>Vous êtes ?</label>
            <div style={{ position: 'relative' }}>
              <select value={form.role}
                onChange={e => setForm({...form, role: e.target.value})}
                style={{...inputStyle, cursor: 'pointer', appearance: 'none'}}>
                <option value="patient">🧑‍⚕️ Patient - Je cherche un soin</option>
                <option value="medecin">👨‍⚕️ Médecin - Je donne des soins</option>
              </select>
              <div style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#16a34a' }}>▼</div>
            </div>
          </div>

          <button type="submit" disabled={loading} style={{
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            color: 'white', border: 'none', padding: '1rem',
            borderRadius: '14px', fontSize: '1.05rem', fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer', marginTop: '1rem',
            boxShadow: '0 10px 25px rgba(34,197,94,0.25)',
            fontFamily: "'DM Sans', sans-serif",
            transition: 'all 0.3s ease',
            opacity: loading ? 0.7 : 1
          }}
          onMouseEnter={e => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
          onMouseLeave={e => !loading && (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {loading ? 'Traitement en cours...' : "Créer mon compte"}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', color: '#166534', fontSize: '0.95rem' }}>
          Vous avez déjà un compte ?{' '}
          <a href="/login" style={{ color: '#16a34a', fontWeight: 800, textDecoration: 'none', borderBottom: '2px solid #d1fae5' }}>
            Se connecter
          </a>
        </p>
      </div>
    </div>
  )
}