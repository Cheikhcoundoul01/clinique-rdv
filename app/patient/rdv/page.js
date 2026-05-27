'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function PrendreRDV() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [dispos, setDispos] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
    fetch('/api/disponibilites')
      .then(r => r.json())
      .then(setDispos)
  }, [status])

  const prendrRDV = async (dispo) => {
    const res = await fetch('/api/rdv', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        disponibiliteId: dispo.id,
        medecinId: dispo.medecinId,
        date: dispo.date,
        heure: dispo.heure
      })
    })
    if (res.ok) {
      setMessage('Votre rendez-vous a été enregistré avec succès !')
      setDispos(dispos.filter(d => d.id !== dispo.id))
      // Masquer le message après 5 secondes
      setTimeout(() => setMessage(''), 5000)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      padding: '2rem', position: 'relative', overflow: 'hidden'
    }}>
      {/* Animations CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dispo-card { 
          animation: fadeIn 0.5s ease-out forwards;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .dispo-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(22,101,52,0.08) !important;
        }
      `}</style>

      {/* Déco */}
      <div style={{
        position: 'fixed', width: '500px', height: '500px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.1)',
        top: '-150px', right: '-100px', pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '750px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <button onClick={() => router.push('/dashboard')} style={{
          background: 'white', border: '1px solid #bbf7d0',
          color: '#16a34a', padding: '0.6rem 1.4rem',
          borderRadius: '50px', cursor: 'pointer', marginBottom: '2.5rem',
          fontSize: '0.9rem', fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700, boxShadow: '0 4px 10px rgba(22,101,52,0.05)'
        }}>← Dashboard</button>

        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontSize: '2.2rem',
          fontWeight: 800, color: '#14532d', marginBottom: '0.5rem'
        }}>📅 Prendre un RDV</h1>
        <p style={{ color: '#166534', opacity: 0.7, marginBottom: '2.5rem' }}>
          Sélectionnez un créneau parmi nos médecins disponibles au Sénégal.
        </p>

        {message && (
          <div style={{
            background: '#d1fae5', border: '1px solid #6ee7b7',
            borderRadius: '16px', padding: '1.2rem 1.8rem',
            color: '#065f46', marginBottom: '2rem', fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: '10px',
            boxShadow: '0 10px 20px rgba(52,211,153,0.15)'
          }}>
            <span>✅</span> {message}
          </div>
        )}

        {dispos.length === 0 && !message && (
          <div style={{
            background: 'white', border: '1px solid rgba(34,197,94,0.1)',
            borderRadius: '24px', padding: '4rem 2rem', textAlign: 'center',
            boxShadow: '0 15px 35px rgba(22,101,52,0.05)'
          }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>🗓️</div>
            <p style={{ color: '#14532d', fontWeight: 700, fontSize: '1.1rem' }}>Plus de créneaux disponibles</p>
            <p style={{ color: '#166534', opacity: 0.6, marginTop: '0.5rem' }}>Revenez un peu plus tard pour de nouvelles disponibilités.</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {dispos.map((dispo, index) => (
            <div key={dispo.id} 
              className="dispo-card"
              style={{
                background: 'white', border: '1px solid rgba(34,197,94,0.1)',
                borderRadius: '20px', padding: '1.8rem', display: 'flex',
                justifyContent: 'space-between', alignItems: 'center',
                boxShadow: '0 8px 20px rgba(22,101,52,0.03)',
                animationDelay: `${index * 0.1}s`
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                <div style={{
                  width: '52px', height: '52px',
                  background: '#f0fdf4', border: '1px solid #d1fae5',
                  borderRadius: '15px', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '1.6rem'
                }}>👨‍⚕️</div>
                <div>
                  <p style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 800,
                    color: '#14532d', fontSize: '1.1rem', marginBottom: '0.2rem'
                  }}>Dr. {dispo.medecin.nom}</p>
                  <p style={{ color: '#16a34a', fontSize: '0.9rem', fontWeight: 600 }}>
                    {new Date(dispo.date).toLocaleDateString('fr-FR', {
                      weekday: 'long', day: 'numeric', month: 'long'
                    })} à <span style={{ background: '#dcfce7', padding: '2px 6px', borderRadius: '6px' }}>{dispo.heure}</span>
                  </p>
                </div>
              </div>
              
              <button onClick={() => prendrRDV(dispo)} style={{
                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                color: 'white', border: 'none', padding: '0.85rem 1.8rem',
                borderRadius: '50px', cursor: 'pointer', fontWeight: 700,
                fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif",
                boxShadow: '0 8px 20px rgba(34,197,94,0.25)',
                transition: 'all 0.3s ease'
              }}>Réserver</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}