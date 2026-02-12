import { CampoDeEntrada } from "../CampoDeEntrada";
import { CampoDeFormulario } from "../CampoDeFormulario";
import { Label } from "../Label";
import { TituloFormulario } from "../TituloFormulario";
import { BotaoForm } from "../BotaoForm";
import "./formulario-de-evento.estilos.css";
import { ListaSuspensa } from "../ListaSuspensa";

export function FormularioDeEvento({ temas, aoSubmeter }) {
  function quandoFormSubmetido(formData) {
    console.log("criar novo evento", formData);
    const evento = {
      capa: formData.get("capa"),
      tema: temas.find((item) => item.nome == formData.get("tema")),
      data: new Date(formData.get("data-evento")),
      titulo: formData.get("nomeEvento"),
    };
    aoSubmeter(evento);
  }

  return (
    <form className="form-evento" action={quandoFormSubmetido}>
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>

      <div className="campos">
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">Qual o nome do evento?</Label>
          <CampoDeEntrada
            type="text"
            name="nomeEvento"
            id="nomeEvento"
            placeholder="Summer dev hits"
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="capa">Qual o endereço da imagem de capa?</Label>
          <CampoDeEntrada
            type="text"
            id="capa"
            name="capa"
            placeholder="https://"
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="data-evento">Qual a data do evento?</Label>
          <CampoDeEntrada
            type="date"
            id="data-evento"
            name="data-evento"
            placeholder="Summer dev hits"
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="temaEvento">Qual o tema do evento?</Label>
          <ListaSuspensa id="tema" name="tema" temas={temas}></ListaSuspensa>
        </CampoDeFormulario>
        <BotaoForm>Criar evento</BotaoForm>
      </div>
    </form>
  );
}
