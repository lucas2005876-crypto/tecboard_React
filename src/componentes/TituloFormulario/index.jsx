import './titulo-form.estilos.css'
//props é um OBJETO
//da pra usar . pra pegar propriedades: props.algumaCoisa
export function TituloFormulario(props){
  return (
    <h2 className='titulo-form'>{props.children}</h2>
  )
}