import React from 'react';
import InputUser from '../../componentes/InputUser.tsx'
import useUsers from "../hooks/useUsers.ts";



interface Props {
  // Define your props here
}

const UserForm = (props: Props) => {
const { usuario} = useUsers();
  
  return (
    <>
      <div className="container">
        <h1 className="text-center">Formulario</h1>
        <InputUser id={"id"} value={usuario.id} name= {"id"} label={"id"} onChange={(e) => console.log(e)} ></InputUser>

        <InputUser id={"primer-nom"} value={"primer nombre"} name= {"primerNombre"} label={"Primer Nombre"} onChange={(e) => console.log(e)} ></InputUser>
<InputUser id={"segundo-nom"} value={"segundo nombre"} name= {"segundoNombre"} label={"Segundo Nombre"} onChange={(e) => console.log(e)} ></InputUser>
        
      </div>
      
    </>
  );
};

export default UserForm;