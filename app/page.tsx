'use client'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #f0fdf4 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '2rem', position: 'relative', overflow: 'hidden'
    }}>
      {/* CSS pour les animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(34, 197, 94, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-fade { animation: fadeIn 0.8s ease-out forwards; }
        .pulse-button { animation: pulse-slow 2s infinite; }
        .stat-item:hover { transform: scale(1.1); transition: all 0.3s ease; }
      `}</style>

      {/* Cercles déco */}
      <div style={{
        position: 'absolute', width: '500px', height: '500px',
        borderRadius: '50%', border: '2px solid rgba(34,197,94,0.15)',
        top: '-100px', right: '-100px', pointerEvents: 'none'
      }} />

      {/* Header / Logo */}
      <div className="animate-fade" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '3rem' }}>
        <div className="animate-float" style={{
          width: '50px', height: '50px',
          background: 'linear-gradient(135deg, #22c55e, #16a34a)',
          borderRadius: '14px', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '24px',
          boxShadow: '0 8px 20px rgba(34,197,94,0.3)'
        }}>➕</div>
        <span style={{
          fontFamily: "'Syne', sans-serif", fontSize: '2.2rem',
          fontWeight: 800, color: '#14532d', letterSpacing: '-1px'
        }}>CareConnect</span>
      </div>

      {/* Main Content */}
      <div className="animate-fade" style={{ textAlign: 'center', animationDelay: '0.2s', opacity: 0 }}>
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontSize: '4rem',
          fontWeight: 800, color: '#14532d', textAlign: 'center',
          lineHeight: 1.1, marginBottom: '1.5rem', maxWidth: '800px'
        }}>
          Prenez soin de vous,<br />
          <span style={{ 
            color: '#22c55e', 
            background: 'linear-gradient(to right, #22c55e, #16a34a)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>simplement.</span>
        </h1>

        <p style={{
          color: '#166534', fontSize: '1.2rem', textAlign: 'center',
          maxWidth: '500px', margin: '0 auto 3rem auto',
          lineHeight: 1.7, opacity: 0.8
        }}>
          La plateforme santé qui facilite la rencontre entre patients et praticiens au Sénégal.
        </p>
      </div>

      {/* Buttons */}
      <div className="animate-fade" style={{ 
        display: 'flex', gap: '1.5rem', flexWrap: 'wrap', 
        justifyContent: 'center', animationDelay: '0.4s', opacity: 0 
      }}>
        <button 
          onClick={() => router.push('/register')} 
          className="pulse-button"
          style={{
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            color: 'white', border: 'none', padding: '1.2rem 3rem',
            borderRadius: '50px', fontSize: '1.1rem', fontWeight: 700,
            cursor: 'pointer', boxShadow: '0 10px 25px rgba(34,197,94,0.3)',
            fontFamily: "'DM Sans', sans-serif", transition: 'transform 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          Commencer maintenant
        </button>

        <button 
          onClick={() => router.push('/login')} 
          style={{
            background: 'white', color: '#16a34a',
            border: '2px solid #22c55e', padding: '1.2rem 3rem',
            borderRadius: '50px', fontSize: '1.1rem', fontWeight: 700,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#f0fdf4';
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'white';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          Se connecter
        </button>
      </div>

      {/* Stats Section */}
      <div className="animate-fade" style={{ 
        display: 'flex', gap: '4rem', marginTop: '6rem', 
        flexWrap: 'wrap', justifyContent: 'center',
        animationDelay: '0.6s', opacity: 0 
      }}>
        {[
          ['100+', 'Médecins vérifiés', '🏥'], 
          ['500+', 'Patients satisfaits', '😊'], 
          ['24/7', 'Service disponible', '⚡']
        ].map(([num, label, icon]) => (
          <div key={label} className="stat-item" style={{ textAlign: 'center', cursor: 'default' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '2.5rem', fontWeight: 800, color: '#14532d' }}>{num}</div>
            <div style={{ color: '#16a34a', fontSize: '1rem', fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Petite note déco en bas */}
      <div style={{ 
        position: 'absolute', bottom: '20px', color: '#16a34a', 
        fontSize: '0.8rem', opacity: 0.5, letterSpacing: '1px' 
      }}>
      
      </div>
    </div>
  )
}