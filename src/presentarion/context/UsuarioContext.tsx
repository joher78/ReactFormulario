import  { createContext, useEffect, useState, type ReactNode } from 'react'
import type { UsuarioModel } from '../../domain/models/UsuarioModel';

import { UsuarioAdapter } from '../../infrastructure/adapters/UsuarioAdapter';
const usuarioAdapter = new UsuarioAdapter();

interface UsuariosContextType {
  usuarios: UsuarioModel[];
  loading: boolean;
  saveUsuario: (usuario: UsuarioModel) => void;
  eliminarUsuario: (id: number) => void;
  usuario: UsuarioModel | null;
}

// Creamos el Context
 export const UsuarioContext = createContext<UsuariosContextType | undefined>(
  undefined
);


type Props = {
   children: ReactNode;
}

export function UsuarioContextProvider(props: Props) {

  const {children} = props;



 const [usuarios, setUsuarios] = useState<UsuarioModel[]>([]);

const [usuario, setUsuario] = useState<UsuarioModel | null>(null);
  
  const [loading, setLoading] = useState(true);

 useEffect(() => {

    const cargar = async () => {
      try {
        const data = await usuarioAdapter.listar();
        setUsuarios(data);
      } catch (error) {
        console.error("Error al cargar usuarios:", error);
      } finally {
        setLoading(false);
      }
    };

    cargar();

  }, []);


useEffect(() => {

    const carga = async () => {
      try {
        const data1 = await usuarioAdapter.usuarioId(1);
        setUsuario(data1);
      } catch (error) {
        console.error("Error al cargar usuarios:", error);
      } finally {
        setLoading(false);
      }
    };

    carga();

  }, []);

  
  function saveUsuario(usuario: UsuarioModel) {
    setUsuarios( [...usuarios,  usuario])
  }

  function eliminarUsuario(id:number) {
    console.log("elimina " + id)
    setUsuarios(usuarios.filter((x) => x.id !== id))
  }

  return (
    <UsuarioContext.Provider value={{ usuarios: usuarios, loading : loading, saveUsuario: saveUsuario, eliminarUsuario: eliminarUsuario, usuario: usuario }}>
      {children}
    </UsuarioContext.Provider>
  );
}

export default UsuarioContext