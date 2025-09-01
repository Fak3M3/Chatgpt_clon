import React, { useRef, useState } from 'react'

const UseForm = () => {
  const [user, setUser] = useState({
    primerNombre: '',
    apellido: '',
    email: '',
    confirmEmail: '',
    password: '',
    confirmPassword: '',
    genero: '',
    edad: '',
  })

  const errores = useRef({})

  const DataCapture = (e) => {
    const UserName = e.target.name
    const UserValue = e.target.value
    setUser({ ...user, [UserName]: UserValue })
  }

  const validateData = () => {
    if (user.primerNombre === '') {
      errores.current.mensaje = ' El campo nombre es requerido '
      alert(errores.current.mensaje)
      return false
    }
  }

  const setDataCapture = (e) => {
    e.preventDefault()
    if (!validateData()) {
      return
    }
    alert('Envio de formulario exitosos')
  }

  return {
    DataCapture,
    setDataCapture,
    user
  }
}

export default UseForm
