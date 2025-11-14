import { useState, useEffect } from 'react'
import { generateQuestions } from './allData'

export default function PhysicsFlashcards({ subject = 'AQA Physics' }) {
  const [cards, setCards] = useState([])
  const [index, setIndex] = useState(0)
  const [showDef, setShowDef] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const arr = generateQuestions(subject || 'AQA Physics').slice(0, 100)
    // shuffle initially
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp
    }
    setCards(arr)
    setIndex(0)
    setShowDef(false)
    setShowHint(false)
  }, [subject])

  const nextCard = () => setIndex(prev => (prev + 1) % Math.max(cards.length, 1))
  const prevCard = () => setIndex(prev => (prev - 1 + Math.max(cards.length, 1)) % Math.max(cards.length, 1))
  const shuffleAgain = () => {
    setCards(prev => {
      const arr = [...prev]
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp
      }
      return arr
    })
    setIndex(0)
    setShowDef(false)
    setShowHint(false)
  }

  const card = cards[index] || { eq: 'Select a topic to load cards', def: '', hint: '' }

  return (
    <div style={{minHeight:'80vh', padding:24, fontFamily:'Arial, Helvetica, sans-serif'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, marginBottom:12}}>
        <div>
          <h2 style={{margin:0}}>{subject}</h2>
          <p style={{margin:0, color:'#6b7280'}}>Interactive flashcards — 100 items</p>
        </div>
        <div>
          <label style={{display:'flex', alignItems:'center', gap:8}}>
            <input type='checkbox' checked={darkMode} onChange={() => setDarkMode(dm => !dm)} />
            <span>{darkMode ? 'Dark' : 'Light'}</span>
          </label>
        </div>
      </div>

      <div onClick={() => setShowDef(d => !d)} style={{cursor:'pointer', width:'100%', maxWidth:800, height:300, borderRadius:12, background: darkMode ? '#111' : '#fff', color: darkMode ? '#ff6b6b' : '#b91c1c', boxShadow:'0 6px 20px rgba(0,0,0,0.08)', display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center', padding:20}}>
        <div>
          <h3 style={{margin:0}}>{showDef ? card.def : card.eq}</h3>
          {showHint && <p style={{marginTop:10, color:'#6b7280'}}>Hint: {card.hint}</p>}
        </div>
      </div>

      <div style={{display:'flex', gap:8, marginTop:18, flexWrap:'wrap'}}>
        <button onClick={prevCard} style={{padding:'8px 12px'}}>Previous</button>
        <button onClick={() => setShowDef(d => !d)} style={{padding:'8px 12px', background:'#b91c1c', color:'#fff'}}>Flip</button>
        <button onClick={() => setShowHint(h => !h)} style={{padding:'8px 12px'}}>Hint</button>
        <button onClick={nextCard} style={{padding:'8px 12px'}}>Next</button>
        <button onClick={shuffleAgain} style={{padding:'8px 12px', background:'#991b1b', color:'#fff'}}>Shuffle Again</button>
      </div>

      <p style={{marginTop:12}}>Card {cards.length ? index + 1 : 0} of {cards.length}</p>
    </div>
  )
}
