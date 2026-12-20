export interface UsuarioModel{
  numeroDocumento : string,
  primerNombre: string,
  segundoNombre: string,
  primerApellido:string,
  segundoApellido:string,
  fechaNacimiento:string,
  estadoCivil:string,
  gradoEstudio:string,
  telefono:string
}

export interface DireccionModel{
  id : number,
  direccion: string,
  barrio: string,
  municipio:string,
  pais:string,
}