import React from 'react'
import axios from 'axios'
import Advice from './component/advice' 
import './index.css'
const App = () => {
  return (
    <div style={{ 
  backgroundImage: "url('/bg.png')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '100vw',
  height: '100vh'   // ← hauteur obligatoire !
}} className='flex justify-center items-center'>
 <Advice />
</div>
  )
}

export default App
