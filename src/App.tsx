import './App.css'
import { UsuarioContextProvider } from './presentarion/context/UsuarioContext'
import StepGeneral from './presentarion/pages/steps/StepGeneral'
import RouterApp from './presentarion/routers/RouterApp'

function App() {
 
  return (
    <UsuarioContextProvider>
      <RouterApp></RouterApp>
    </UsuarioContextProvider>
  
  )
}

export default App
