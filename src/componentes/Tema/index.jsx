import "./tema.estilos.css";

export function Tema({ tema }) {
  return <h3 className="tituloTema">{tema.nome}</h3>;
}
