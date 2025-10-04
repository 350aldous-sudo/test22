import React from 'react'
import { FileText } from 'lucide-react'

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1 style={{ color: '#2563eb' }}>Mon App Facturation</h1>
      <p>Projet React + Vite simplifié, prêt pour GitHub et StackBlitz.</p>
      <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <FileText size={32} strokeWidth={1.5} color="#2563eb" />
        <span>Exemple d’icône avec lucide-react</span>
      </div>
    </div>
  )
}
