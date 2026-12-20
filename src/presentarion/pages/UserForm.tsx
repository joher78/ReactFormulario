
import { useParams } from 'react-router-dom';
import InputUser from '../../componentes/InputUser.tsx'
import useUsers from '../hooks/useUsers.ts';
import { useEffect } from 'react';




interface Props {
  // Define your props here
  onNext?: ()=>void;
}

const UserForm = ({onNext}: Props) => {

const { id } = useParams<{ id: string }>();
  
const { usuario, usuarioId} = useUsers();
  
useEffect (()=>{
  usuarioId(id);
},[])

  return (
    <>
      <div className="container">
        <h1 className="text-center">Formulario</h1>
        <InputUser id={"num-doc"} value={String(usuario?.numeroDocumento) ?? ""}  name= {"numeroDocumento"} label={"Numero documento"} onChange={() => console.log("uno")} ></InputUser>
        <InputUser id={"primer-nom"} value={usuario?.primerNombre ?? ""} name= {"primerNombre"} label={"Primer Nombre"} onChange={() => console.log("uno")} ></InputUser>
        <InputUser id={"segundo-nom"} value={usuario?.segundoNombre ?? ""} name= {"segundoNombre"} label={"Segundo Nombre"} onChange={() => console.log("dos")} ></InputUser>

      <div>
        <button onClick={onNext}> sigiente </button>
      </div>

      </div>

     
      
    </>
  );
};

export default UserForm;