'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    async function checkConnection() {
      const { data, error } = await supabase.auth.getSession()
      if (error) {
        setStatus('❌ Error: ' + error.message)
      } else {
        setStatus('✅ Supabase connected!')
      }
      console.log('Session data:', data)
    }
    checkConnection()
  }, [])

  return (
    <main style={{ padding: '2rem' }}>
      <h1>WorkFlow</h1>
      <p>{status}</p>
    </main>
  )
}