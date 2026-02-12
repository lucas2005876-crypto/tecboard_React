import "./Lista-Suspensa.estilos.css";

export function ListaSuspensa({ temas, ...rest }) {
  return (
    <select {...rest} className="lista-suspensa" defaultValue="">
      <option value="" disabled>
        Selecione um tema
      </option>
      {temas.map(function (item) {
        return (
          <option value={item.nome} key={item.id}>
            {item.nome}
          </option>
        );
      })}
    </select>
  );
}
