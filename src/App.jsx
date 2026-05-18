import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
//Components
import Header from './Components/Header/Header'
import Nav from './Components/Nav/Nav'
import Footer from './Components/Footer/Footer'
//Pages
import Characters from './Pages/Characters/Characters'
import CharacterDetails from './Pages/CharacterDetails/CharacterDetails'

function App() {
  return (
    <>
      <Router>
        <Header />
        <Nav />
        <Routes>
          <Route path='/' element={<Characters />} />
          <Route path='/about' element={<CharacterDetails />} />
          <Route path='/characters/:id' element={<CharacterDetails />} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App
