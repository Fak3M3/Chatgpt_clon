import React from 'react'
import UseForm from '../componentes/UseForm.jsx'

const Formulario = () => {
  const { DataCapture, enviarData, user } = UseForm()
  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <div className='w-full max-w-md bg-white rounded-lg shadow-md p-6'>
        <h2 className='text-2xl font-bold text-gray-900 mb-4'>
          Registro de Usuario
        </h2>
        <form
          className='flex flex-col'
          onSubmit={(e) => {
            enviarData(e)
            console.log(user)
          }}
        >
          <input
            placeholder='First Name'
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150'
            type='text'
            name='primerNombre'
            onChange={(e) => {
              DataCapture(e)
            }}
          />
          <input
            placeholder='Last Name'
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150'
            type='text'
            name='apellido'
            onChange={(e) => {
              DataCapture(e)
            }}
          />
          <input
            placeholder='Email'
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150'
            type='email'
            name='email'
            onChange={(e) => {
              DataCapture(e)
            }}
          />
          <input
            placeholder='Confirm Email'
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150'
            type='email'
            name='confirmEmail'
            onChange={(e) => {
              DataCapture(e)
            }}
          />
          <input
            placeholder='Password'
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150'
            type='password'
            name='password'
            onChange={(e) => {
              DataCapture(e)
            }}
          />
          <input
            placeholder='Confirm Password'
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150'
            type='password'
            name='confirmPassword'
            onChange={(e) => {
              DataCapture(e)
            }}
          />
          <label
            className='text-sm mb-2 text-gray-900 cursor-pointer'
            htmlFor='gender'
          >
            Gender
          </label>
          <select
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150'
            id='gender'
            name='genero'
            onChange={(e) => {
              DataCapture(e)
            }}
          >
            <option value='male'>Male</option>
            <option value='female'>Female</option>
            <option value='other'>Other</option>
          </select>
          <label className='text-sm mb-2 text-gray-900 cursor-pointer' htmlFor='age'>
            Age
          </label>
          <input
            className='bg-gray-100 text-gray-900 border-0 rounded-md p-2'
            id='age'
            type='date'
            name='edad'
            onChange={(e) => {
              DataCapture(e)
            }}
          />
          <p className='text-gray-900 space-x-4 mt-4'>
            Ya tienes una cuente?
            <a className='text-sm text-blue-500 hover:underline mt-4' href='#'>
              Login
            </a>
          </p>
          <button
            className='bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold py-2 px-4 rounded-md mt-4 hover:bg-indigo-600 hover:to-blue-600 transition ease-in-out duration-150'
            type='submit'
          >
            Registrarse
          </button>
        </form>
      </div>
      <pre className='mt-4'>{JSON.stringify(user, null, 2)}</pre>
    </div>
  )
}

export default Formulario
