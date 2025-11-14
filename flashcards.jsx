import { useRouter } from 'next/router'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// dynamic import to avoid SSR issues with browser-only code
const PhysicsFlashcards = dynamic(() => import('../components/PhysicsFlashcards'), { ssr: false })

export default function FlashcardsPage() {
  const router = useRouter()
  const { subject } = router.query
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (typeof subject === 'string') setReady(true)
  }, [subject])

  if (!ready) {
    return (
      <div style={{padding:24, fontFamily:'Arial, Helvetica, sans-serif'}}>
        <p>Loading...</p>
        <p><Link href="/">Back</Link></p>
      </div>
    )
  }

  return (
    <div>
      <div style={{padding:12, borderBottom:'1px solid #eee'}}>
        <Link href="/"><a style={{marginRight:12}}>← Back</a></Link>
        <span style={{fontWeight:600}}>{subject}</span>
      </div>
      <PhysicsFlashcards subject={subject} />
    </div>
  )
}
