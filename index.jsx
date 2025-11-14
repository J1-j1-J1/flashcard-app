import { useRouter } from 'next/router'
import { useState } from 'react'

const SUBJECTS = ['Maths','English','AQA Chemistry','AQA Physics','AQA Biology','Computer Science','History','Geography','Spanish','French','Art']

export default function Home() {
  const router = useRouter()
  const [selected, setSelected] = useState(null)

  const go = (subject) => {
    // Navigate to flashcards page with subject query
    router.push(`/flashcards?subject=${encodeURIComponent(subject)}`)
  }

  return (
    <div style={{minHeight:'100vh', padding:24, fontFamily:'Arial, Helvetica, sans-serif', background:'#fff', color:'#111'}}>
      <h1 style={{fontSize:28}}>Choose a subject</h1>
      <p style={{marginTop:8}}>Pick a subject to study — each has 100 flashcards.</p>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:12, marginTop:18}}>
        {SUBJECTS.map(s => (
          <button key={s} onClick={() => go(s)} style={{
            padding:16, borderRadius:8, border:'1px solid #ddd', background:'#f8fafc',
            cursor:'pointer', textAlign:'center', height:120, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600
          }}>
            {s}
          </button>
        ))}
      </div>

      <p style={{marginTop:18, color:'#6b7280'}}>Tip: use the Shuffle button on the flashcards page to randomize.</p>
    </div>
  )
}
