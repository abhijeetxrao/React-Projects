import { useState } from 'react'
import Accordian from './components/Accordion/Accordian'
import ColorGenerator from './components/ColorGenerator/colorGenerator'
import './App.css'

function App() {
  
  return (
    <div className='flex flex-col gap-12'>
      {/* Accordion component */}
      <Accordian/>
      {/* Color Generator */}
      <ColorGenerator/>
    </div>
  )
}

export default App
