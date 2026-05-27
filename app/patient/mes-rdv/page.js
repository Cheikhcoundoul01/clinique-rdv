'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function MesRDV() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [rdvs, setRdvs] = useState([])

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
    fetch('/api/mes-rdv')
      .then(r => r.json())
      .then(setRdvs)
  }, [status])

  // Statuts avec couleurs adaptées au thème clair
  const statutConfig = {
    'en attente': { color: '#b45309', bg: '#fef3c7', border: '#fcd34d', icon: '⏳' },
    'validé': { color: '#065f46', bg: '#d1fae5', border: '#6ee7b7', icon: '✅' },
    'refusé': { color: '#991b1b', bg: '#fee2e2', border: '#fecaca', icon: '❌' },
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      padding: '2rem', position: 'relative', overflow: 'hidden'
    }}>
      {/* Animation d'entrée */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-card { animation: slideUp 0.5s ease-out forwards; }
      `}</style>

      {/* Déco cercles */}
      <div style={{
        position: 'fixed', width: '400px', height: '400px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.1)',
        top: '-80px', right: '-80px', pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <button onClick={() => router.push('/dashboard')} style={{
          background: 'white', border: '1px solid #bbf7d0',
          color: '#16a34a', padding: '0.6rem 1.4rem',
          borderRadius: '50px', cursor: 'pointer', marginBottom: '2.5rem',
          fontSize: '0.9rem', fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700, boxShadow: '0 4px 12px rgba(22,101,52,0.05)'
        }}>← Retour au Dashboard</button>

        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontSize: '2.2rem',
          fontWeight: 800, color: '#14532d', marginBottom: '0.5rem'
        }}>📋 Mes Rendez-vous</h1>
        <p style={{ color: '#166534', opacity: 0.7, marginBottom: '2.5rem' }}>
          Retrouvez l'historique et l'état de vos consultations.
        </p>

        {rdvs.length === 0 && (
          <div className="animate-card" style={{
            background: 'white', border: '1px solid rgba(34,197,94,0.1)',
            borderRadius: '24px', padding: '4rem 2rem', textAlign: 'center',
            boxShadow: '0 15px 35px rgba(22,101,52,0.05)'
          }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>📅</div>
            <p style={{ color: '#14532d', fontWeight: 700, fontSize: '1.1rem' }}>Pas de rendez-vous prévu</p>
            <p style={{ color: '#166534', opacity: 0.6, marginTop: '0.5rem' }}>Prenez votre premier rendez-vous dès maintenant !</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {rdvs.map((rdv, index) => {
            const config = statutConfig[rdv.statut] || statutConfig['en attente']
            return (
              <div key={rdv.id} 
                   className="animate-card"
                   style={{
                background: 'white',
                border: '1px solid rgba(34,197,94,0.1)', 
                borderRadius: '20px',
                padding: '1.8rem', 
                boxShadow: '0 10px 25px rgba(22,101,52,0.04)',
                animationDelay: `${index * 0.1}s`,
                opacity: 0 // Géré par l'animation
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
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
                      }}>Dr. {rdv.medecin.nom}</p>
                      <p style={{ color: '#16a34a', fontSize: '0.9rem', fontWeight: 600 }}>
                         {new Date(rdv.date).toLocaleDateString('fr-FR', {
                          weekday: 'long', day: 'numeric', month: 'long'
                        })} à {rdv.heure}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{
                    background: config.bg, 
                    border: `1px solid ${config.border}`,
                    borderRadius: '50px', 
                    padding: '0.5rem 1.2rem',
                    color: config.color, 
                    fontSize: '0.85rem', 
                    fontWeight: 700,
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    {config.icon} {rdv.statut}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}