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
    errores.current.mensaje = ''
    alert('Validacion exitosa')
    return true
  }

  const enviarData = (e) => {
    e.preventDefault()
    if (!validateData()) {
      return false
    }
    alert('Envio de formulario exitosos')
    return true
  }

  return {
    DataCapture,
    enviarData,
    user
  }
}

export default UseForm
