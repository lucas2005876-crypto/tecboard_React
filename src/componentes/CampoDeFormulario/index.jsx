import "./campoF.estilos.css"

// para entender essa: pense que eu recebi x na function, quando ja ao declarar a variavel
// eu coloco {children}, eu ja pego o .children

export function CampoDeFormulario({children}){
  return(
    <fieldset className="campo-form">
      {children}
    </fieldset>
  )
}