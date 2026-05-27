'use client'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status])

  if (status === 'loading') return (
    <div style={{
      minHeight: '100vh',
      background: '#f0fdf4',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{ color: '#22c55e', fontFamily: "'Syne', sans-serif", fontSize: '1.2rem' }}>
        Chargement de votre espace...
      </div>
    </div>
  )

  const isPatient = session?.user?.role === 'patient'

  // Couleurs adaptées au thème vert
  const cards = isPatient ? [
    { icon: '📅', title: 'Prendre un RDV', desc: 'Choisir un médecin et réserver un créneau', path: '/patient/rdv', color: '#22c55e' },
    { icon: '📋', title: 'Mes Rendez-vous', desc: "Suivre l'état de mes rendez-vous", path: '/patient/mes-rdv', color: '#10b981' },
  ] : [
    { icon: '🕐', title: 'Mes Disponibilités', desc: 'Gérer mes créneaux disponibles', path: '/medecin/disponibilites', color: '#22c55e' },
    { icon: '✅', title: 'Demandes de RDV', desc: 'Valider ou refuser les demandes', path: '/medecin/demandes', color: '#10b981' },
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      position: 'relative', overflow: 'hidden',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      {/* Animation d'entrée globale */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-card {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>

      {/* Cercles déco */}
      <div style={{
        position: 'fixed', width: '500px', height: '500px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.1)',
        top: '-100px', right: '-100px', pointerEvents: 'none'
      }} />

      {/* Navbar */}
      <nav style={{
        background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(34,197,94,0.1)',
        padding: '1rem 2rem', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        position: 'sticky', top: 0, zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            borderRadius: '10px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '16px',
            boxShadow: '0 4px 12px rgba(34,197,94,0.2)'
          }}>➕</div>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontSize: '1.3rem',
            fontWeight: 800, color: '#14532d'
          }}>CareConnect</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            background: '#dcfce7', border: '1px solid #bbf7d0',
            borderRadius: '50px', padding: '0.4rem 1rem',
            color: '#166534', fontSize: '0.85rem', fontWeight: 600
          }}>
            {isPatient ? '🧑‍⚕️ Patient' : '👨‍⚕️ Médecin'}
          </div>
          <button onClick={() => signOut({ callbackUrl: '/login' })} style={{
            background: '#fee2e2', border: '1px solid #fecaca',
            color: '#991b1b', padding: '0.5rem 1.2rem', borderRadius: '50px',
            cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600,
            transition: 'all 0.2s ease'
          }}>
            Déconnexion
          </button>
        </div>
      </nav>

      {/* Contenu */}
      <div style={{ padding: '3rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem', animation: 'fadeIn 0.5s ease-out' }}>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontSize: '2.5rem',
            fontWeight: 800, color: '#14532d', marginBottom: '0.5rem'
          }}>
            Bonjour, {session?.user?.nom} 👋
          </h1>
          <p style={{ color: '#166534', fontSize: '1.1rem', opacity: 0.7 }}>
            {isPatient
              ? 'Heureux de vous revoir. Gérez vos rendez-vous santé en toute simplicité.'
              : 'Gérez vos disponibilités et vos consultations du jour.'}
          </p>
        </div>

        {/* Cards avec Animation */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {cards.map((card, index) => (
            <div 
              key={card.path} 
              className="animate-card"
              onClick={() => router.push(card.path)}
              style={{
                background: 'white',
                border: '1px solid rgba(34,197,94,0.1)', borderRadius: '24px',
                padding: '2rem', cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 10px 25px rgba(22,101,52,0.05)',
                animationDelay: `${index * 0.1}s` // Animation décalée
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = `0 20px 40px rgba(34,197,94,0.15)`
                e.currentTarget.style.borderColor = card.color
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(22,101,52,0.05)'
                e.currentTarget.style.borderColor = 'rgba(34,197,94,0.1)'
              }}
            >
              <div style={{
                width: '60px', height: '60px',
                background: '#f0fdf4',
                border: `1px solid ${card.color}33`,
                borderRadius: '18px', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '1.8rem', marginBottom: '1.5rem'
              }}>{card.icon}</div>
              
              <h2 style={{
                fontFamily: "'Syne', sans-serif", fontSize: '1.4rem',
                fontWeight: 700, color: '#14532d', marginBottom: '0.7rem'
              }}>{card.title}</h2>
              
              <p style={{ color: '#166534', fontSize: '0.95rem', lineHeight: 1.6, opacity: 0.7 }}>
                {card.desc}
              </p>
              
              <div style={{
                marginTop: '1.5rem', color: card.color,
                fontSize: '0.95rem', fontWeight: 700,
                display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}>
                Accéder à l'espace <span style={{ transition: 'transform 0.2s ease' }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}