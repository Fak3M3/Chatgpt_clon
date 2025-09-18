import { useState } from 'react'

export const useOllamaHook = () => {
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (prompt) => {
    console.log('handleSubmit llamado por:', prompt)
    setLoading(true)
    setResponse('')
    setError(null)

    try {
      const res = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-r1:1.5b',
          prompt,
          max_tokens: 500,
        }),
      })

      if (!res.ok || !res.body) {
        throw new Error('Respuesta invalida')
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder('utf-8')
      let buffer = ''

      while (true) {
        const { value, done } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })

        // Procesa líneas completas
        const lines = buffer.split('\n')
        buffer = lines.pop() // la última línea puede estar incompleta

        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed || !trimmed.startsWith('{')) continue

          try {
            const parsed = JSON.parse(trimmed)
            if (parsed.done) {
              console.log('🟢 FIN DE GENERACIÓN')
              return setLoading(false)
            }
            if (parsed.response) {
              setResponse((prev) => prev + parsed.response)
            }
          } catch (err) {
            console.warn('❗ Error parseando línea JSON', err, line)
          }
        }
      }
    } catch (err) {
      console.error('Error en streaming:', err)
      setError(err.message || 'Error en streaming')
    } finally {
      setLoading(false)
    }
  }

  return { handleSubmit, response, error, loading }
}
export default useOllamaHook
