import './App.css'
import { UsuarioContextProvider } from './presentarion/context/UsuarioContext'
import Usuario from './presentarion/pages/Usuario'
import UserForm from './presentarion/pages/UserForm'

function App() {
 
  return (
    <UsuarioContextProvider>
      <Usuario></Usuario>
      <UserForm></UserForm>
    </UsuarioContextProvider>
  
  )
}

export default App
