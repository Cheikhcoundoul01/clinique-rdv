'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function Demandes() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [demandes, setDemandes] = useState([])

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
    if (status === 'authenticated') {
      fetch('/api/medecin/demandes')
        .then(r => r.ok ? r.json() : [])
        .then(setDemandes)
    }
  }, [status])

  const updateStatut = async (id, statut) => {
    try {
      const res = await fetch('/api/medecin/demandes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: Number(id), statut }) // On s'assure que l'ID est un nombre
      })

      if (res.ok) {
        // Mise à jour instantanée de la liste à l'écran
        setDemandes(prev => prev.map(d => d.id === id ? { ...d, statut } : d))
      } else {
        const errorData = await res.json()
        console.error("Erreur API:", errorData.error)
      }
    } catch (err) {
      console.error("Erreur réseau:", err)
    }
  }

  const statutConfig = {
    'en attente': { color: '#b45309', bg: '#fef3c7', border: '#fcd34d', icon: '⏳' },
    'validé': { color: '#065f46', bg: '#d1fae5', border: '#6ee7b7', icon: '✅' },
    'refusé': { color: '#991b1b', bg: '#fee2e2', border: '#fecaca', icon: '❌' },
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', padding: '2rem' }}>
      <style>{`
        @keyframes popIn { 0% { opacity: 0; transform: scale(0.95); } 100% { opacity: 1; transform: scale(1); } }
        .animate-pop { animation: popIn 0.4s ease-out forwards; }
      `}</style>

      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <button onClick={() => router.push('/dashboard')} style={{ background: 'white', border: '1px solid #bbf7d0', color: '#16a34a', padding: '0.5rem 1.2rem', borderRadius: '50px', cursor: 'pointer', marginBottom: '2rem', fontWeight: 600 }}>← Dashboard</button>

        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: '2.2rem', fontWeight: 800, color: '#14532d', marginBottom: '2rem' }}>✅ Demandes de RDV</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {demandes.map((rdv) => {
            const config = statutConfig[rdv.statut] || statutConfig['en attente']
            return (
              <div key={rdv.id} className="animate-pop" style={{ background: 'white', borderRadius: '20px', padding: '1.5rem', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div>
                    <p style={{ fontWeight: 800, color: '#14532d' }}>{rdv.patient?.nom || "Patient"}</p>
                    <p style={{ fontSize: '0.9rem', color: '#16a34a' }}>Le {new Date(rdv.date).toLocaleDateString()} à {rdv.heure}</p>
                  </div>
                  <div style={{ background: config.bg, color: config.color, border: `1px solid ${config.border}`, padding: '0.4rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700 }}>
                    {config.icon} {rdv.statut}
                  </div>
                </div>

                {rdv.statut === 'en attente' && (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => updateStatut(rdv.id, 'validé')} style={{ background: '#22c55e', color: 'white', border: 'none', padding: '0.7rem', borderRadius: '10px', flex: 1, cursor: 'pointer', fontWeight: 700 }}>Valider</button>
                    <button onClick={() => updateStatut(rdv.id, 'refusé')} style={{ background: 'white', color: '#991b1b', border: '1px solid #fecaca', padding: '0.7rem', borderRadius: '10px', flex: 1, cursor: 'pointer', fontWeight: 700 }}>Refuser</button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}