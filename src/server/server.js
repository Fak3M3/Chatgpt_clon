export async function GuardarDB (chat) {
  try {
    const response = await fetch('http://localhost:3000/api/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(chat),
    })

    if (!response.ok) {
      throw new Error('Error al guardar en la base de datos')
    }

    return await response.json()
  } catch (error) {
    console.error('Error en chatService:', error)
  }
}
export default GuardarDB
