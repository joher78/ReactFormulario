import React from 'react';
import InputUser from '../../componentes/InputUser.tsx'
import useUsers from '../hooks/useUsers.ts';




interface Props {
  // Define your props here
}

const UserForm = (props: Props) => {
const { usuario} = useUsers();
  
  return (
    <>
      <div className="container">
        <h1 className="text-center">Formulario</h1>
        <InputUser id={"id"} value={String(usuario?.id) ?? ""}  name= {"id"} label={"id"} onChange={() => console.log("uno")} ></InputUser>

        <InputUser id={"primer-nom"} value={usuario?.primerNombre ?? ""} name= {"primerNombre"} label={"Primer Nombre"} onChange={() => console.log("uno")} ></InputUser>
<InputUser id={"segundo-nom"} value={usuario?.segundoNombre ?? ""} name= {"segundoNombre"} label={"Segundo Nombre"} onChange={() => console.log("dos")} ></InputUser>
        
      </div>
      
    </>
  );
};

export default UserForm;