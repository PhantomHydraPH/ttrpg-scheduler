'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Erro</h1>
      <p>Algo deu errado.</p>
      <button onClick={() => reset()}>Tentar novamente</button>
    </div>
  )
}
