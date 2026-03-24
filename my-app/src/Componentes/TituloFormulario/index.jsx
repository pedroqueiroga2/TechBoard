import './titulos-do-formulario.estilo.css'

export function TituloFormulario(props){
return(
  <h2 className='titulo-do-formulario'>
    {props.children }  
  </h2>
)

}