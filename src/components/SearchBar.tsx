'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBar() {
  const [cidade, setCidade] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (cidade.trim()) {

      router.push(`/cidade/${encodeURIComponent(cidade.trim())}`)
    }
  }

  return (
    <form onSubmit={handleSearch} className="search-form">
      <input 
        type="text" 
        value={cidade}
        onChange={(e) => setCidade(e.target.value)}
        placeholder="Digite uma cidade (ex: Rio de Janeiro)"
      />
      <button type="submit" className="search-button">Buscar</button>
    </form>
  )
}