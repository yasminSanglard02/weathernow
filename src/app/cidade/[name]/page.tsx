import Link from 'next/link'

export default async function cidade({ params }: { params: Promise<{ name: string }> }) {
 
  const cidade = (await params).name;

  const key = process.env.NEXT_PUBLIC_WEATHER_KEY || 'f092f04f92f0ab7f9499dee2859ba42f';

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&units=metric&lang=pt_br`,
    { cache: 'no-store' }
  )

  const data = await res.json()

  if (!res.ok) {
    return (
      <main style={{ padding: '20px' }}>
        <Link href="/">← Voltar</Link>
        <h2 style={{ color: 'red' }}>Erro: {data.message}</h2>
        <p>Tentou buscar: <strong>{cidade}</strong></p>
      </main>
    )
  }

  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <Link href="/">← Voltar</Link>
      <div style={{ border: '1px solid #ccc', padding: '20px', marginTop: '20px', borderRadius: '10px' }}>
        <h1>{data.name}, {data.sys.country}</h1>
        <p style={{ fontSize: '24px' }}>{data.main.temp}°C</p>
        <p>Clima: {data.weather[0].description}</p>
        <p>Umidade: {data.main.humidity}%</p>
      </div>
    </main>
  )
}