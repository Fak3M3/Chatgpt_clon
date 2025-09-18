import './App.css'
// import React from 'react'
// import Formulario from './formulario/Formulario.jsx'

import { Import } from 'lucide-react'
import { GlobalProvider } from './context/Global-context.jsx'
import History from './history/History.jsx'
import Chat from './Interfaz_chat/Chat.jsx'

function App () {
  return (
    <GlobalProvider>
      <div className='flex h-screen'>
        <History />
        <Chat />
      </div>
    </GlobalProvider>
  )
}

export default App
