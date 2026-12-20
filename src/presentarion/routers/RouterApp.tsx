import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserForm from '../pages/UserForm'
import Home from '../pages/Home'
import StepGeneral from '../pages/steps/StepGeneral'
import Usuario from '../pages/Usuario'

type Props = {}

function RouterApp({}: Props) {
  return (
     <BrowserRouter>
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/usuario/:id" element={<StepGeneral  />} />

                <Route path="/usuarios" element={<Usuario/>} />

                
            </Routes>
        </BrowserRouter>
  )
}

export default RouterApp