import { useState } from 'react'
import './App.css'
import fundo from './assets/fundo.png'
import { Share, Heart, ArrowLeft } from 'lucide-react';

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
  <main>
    <header>
      <button><ArrowLeft /></button>
      <button className='botao2' ><Heart /></button>
      <button className='botao2' ><Share /></button>
    </header>
  </main>
    </>
  )
}


