import { Box } from '@chakra-ui/react'
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import OmOss from './pages/OmOss'
import Navbar from './components/layout/navbar'
import Footer from './components/layout/footer'
import Tjenester from './pages/tjenester/Tjenester'

import React from 'react'
import Fasadevask from './pages/tjenester/Fasadevask'

const App = () => {
  return (
    <Box minHeight={"100vh"}>
      {<Navbar />}
      
      <Routes>

        <Route path="/" element={<HomePage />} />
        <Route path="/om-oss" element={<OmOss />} />
        <Route path="/tjenester" element={<Tjenester />} />
        <Route path="/tjenester/fasadevask" element={<Fasadevask />} />
        {/* Legg til flere ruter her etter behov */}
        
      </Routes>

      { <Footer />}
    </Box>
  )
}

export default App





















































