import { useState } from 'react'
import './App.css'
import LHeader from './components/LandingHeader'
import Hero from './components/Hero'
import Cta from './components/Cta'
import LFooter from './components/LandingFooter'


function App() {

  return (
    <>
      <LHeader />
      <Hero />
      <Cta />
      <LFooter />
    </>
  )
}

export default App
