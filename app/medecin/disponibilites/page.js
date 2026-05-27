'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function Disponibilites() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [dispos, setDispos] = useState([])
  const [form, setForm] = useState({ date: '', heure: '' })
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ date: '', heure: '' })
  const [message, setMessage] = useState('')

  const refreshData = async () => {
    try {
      const res = await fetch('/api/medecin/disponibilites')
      const data = res.ok ? await res.json() : []
      setDispos(data)
    } catch (err) {
      setDispos([])
    }
  }

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
    if (status === 'authenticated') refreshData()
  }, [status])

  const ajouterDispo = async () => {
    if (!form.date || !form.heure) return
    const res = await fetch('/api/medecin/disponibilites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    if (res.ok) {
      refreshData()
      setForm({ date: '', heure: '' })
      setMessage('Créneau ajouté !')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const supprimerDispo = async (id) => {
    if (!confirm('Supprimer ce créneau ?')) return
    const res = await fetch(`/api/medecin/disponibilites?id=${id}`, { method: 'DELETE' })
    if (res.ok) setDispos(dispos.filter(d => d.id !== id))
  }

  const activerEdit = (dispo) => {
    setEditingId(dispo.id)
    setEditForm({ 
      date: new Date(dispo.date).toISOString().split('T')[0], 
      heure: dispo.heure 
    })
  }

  const sauvegarderModif = async (id) => {
    const res = await fetch('/api/medecin/disponibilites', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...editForm })
    })
    if (res.ok) {
      refreshData()
      setEditingId(null)
      setMessage('Modifié avec succès !')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const inputStyle = {
    background: 'white', border: '1px solid #d1fae5', borderRadius: '12px',
    padding: '0.85rem 1rem', color: '#14532d', fontSize: '0.95rem', outline: 'none',
    fontFamily: "'DM Sans', sans-serif", flex: 1
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', padding: '2rem' }}>
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        
        <button onClick={() => router.push('/dashboard')} style={{
          background: 'white', border: '1px solid #bbf7d0', color: '#16a34a',
          padding: '0.5rem 1.2rem', borderRadius: '50px', cursor: 'pointer',
          marginBottom: '2rem', fontSize: '0.9rem', fontWeight: 600
        }}>← Retour au Dashboard</button>

        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: '2.2rem', fontWeight: 800, color: '#14532d', marginBottom: '2rem' }}>🗓️ Mon Planning</h1>

        {/* Formulaire d'ajout */}
        <div style={{
          background: 'white', borderRadius: '24px', padding: '2rem', 
          marginBottom: '2.5rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
        }}>
          {message && <div style={{ background: '#d1fae5', color: '#065f46', padding: '0.8rem', borderRadius: '12px', marginBottom: '1rem', fontWeight: 700 }}>{message}</div>}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} style={inputStyle} />
            <input type="time" value={form.heure} onChange={e => setForm({...form, heure: e.target.value})} style={inputStyle} />
            <button onClick={ajouterDispo} style={{
              background: '#22c55e', color: 'white', border: 'none', padding: '0.85rem 1.8rem',
              borderRadius: '12px', cursor: 'pointer', fontWeight: 700
            }}>Ajouter</button>
          </div>
        </div>

        {/* Liste simple */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {dispos.map((dispo) => (
            <div key={dispo.id} style={{
              background: 'white', borderRadius: '20px', padding: '1.5rem', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #f0fdf4'
            }}>
              {editingId === dispo.id ? (
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <input type="date" value={editForm.date} onChange={e => setEditForm({...editForm, date: e.target.value})} style={inputStyle} />
                  <input type="time" value={editForm.heure} onChange={e => setEditForm({...editForm, heure: e.target.value})} style={inputStyle} />
                  <button onClick={() => sauvegarderModif(dispo.id)} style={{ background: '#14532d', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '10px', cursor: 'pointer' }}>Sauvegarder</button>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontWeight: 800, color: '#14532d', fontSize: '1.1rem' }}>
                      {new Date(dispo.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </p>
                    <p style={{ color: '#16a34a', fontWeight: 500 }}>à {dispo.heure}</p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <button onClick={() => activerEdit(dispo)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '0.6rem 1rem', cursor: 'pointer', fontWeight: 600, color: '#475569' }}>✏️ Modifier</button>
                    <button onClick={() => supprimerDispo(dispo.id)} style={{ background: '#fee2e2', border: 'none', borderRadius: '10px', padding: '0.6rem 1rem', cursor: 'pointer', fontWeight: 600, color: '#991b1b' }}>🗑️ Supprimer</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}