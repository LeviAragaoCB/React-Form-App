import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import InputField from './components/InputField'

function App() {

  return (
    <>
    <h2>Formulário de Cadastros</h2>

    <InputField
      label='Nome'
      name='nome'
      type='text'
    />

    <InputField
      label='Email'
      name='email'
      type='email'
    />

    <InputField
      label='Idade'
      name='idade'
      type='number'
    />

    <select class="form-select" aria-label="Default select example">
      <option selected>Open this select menu</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </select>

    {/* Cep, Logradouro, Número, Bairro, Cidade e Estado */}

    {/* <label htmlFor="nome" className='form-label'>Nome</label>
    <input type="text" name="nome" id="nome" className='form-control' />

    <label htmlFor="Email" className='form-label'>Email</label>
    <input type="email" name="email" id="email" className='form-control' /> */}
    </>
  )
}

export default App
