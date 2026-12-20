import React from 'react'
import InputUser from '../../componentes/InputUser';

type Props = {
     onBack?: ()=>void;
     onNext?: ()=>void;
}

function DireccionForm({onBack, onNext}: Props) {
  return (
    <>

 <div className="container">
        <h1 className="text-center">Formulario</h1>
        <InputUser id={"id"} value={"Id"}  name= {"id"} label={"id"} onChange={() => console.log("uno")} ></InputUser>
        <InputUser id={"direccion"} value={"direccion"} name= {"direccion"} label={"direccion"} onChange={() => console.log("uno")} ></InputUser>
        <InputUser id={"municipio"} value={ "municipio"} name= {"municipio"} label={"municipio"} onChange={() => console.log("dos")} ></InputUser>

      <div className="container">
        <div className="mt-2 d-flex justify-content-around">

        <button onClick={onBack}>volver</button>
        <button onClick={onNext}> sigiente </button>

        </div>
        
      </div>

      </div>

     
    </>
  )
}

export default DireccionForm