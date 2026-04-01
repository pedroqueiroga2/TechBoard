import { CampoDeFormulario } from '../CampoDeFormulario'
import { TituloFormulario } from '../TituloFormulario'
import { Label } from '../Label'
import { CampoInput } from '../Input'
import { Botao } from '../Botao'
import { ListaSuspensa } from '../ListaSuspensa'



import './formulario-de-evento.estilo.css'
export function FormularioDeEvento({ tema, aoSubmeter }) {

    function aoFormSubmetido(formData) {
console.log('Formulário submetido', formData);
const evento = {
    capa:formData.get('capa'),
    tema:tema.find(function(item){
        return item.id == formData.get('temaEvento')
    }),
    data: new Date(formData.get('dataEvento')),
    titulo: formData.get('nomeEvento'),
}

aoSubmeter(evento)
}
    return (
        <form className="form-evento" action={aoFormSubmetido}>
            <TituloFormulario>
                Preencha para criar um evento
            </TituloFormulario>

            <div className="campos">
                <CampoDeFormulario>
                    <Label htmlFor="nomeEvento">Qual o nome do evento?</Label>

                    <CampoInput
                        type="text"
                        id='nomeEvento'
                        placeholder="Summer dev hits"
                        name="nomeEvento"></CampoInput>

                </CampoDeFormulario>


                <CampoDeFormulario>
                    <Label htmlFor="capaEvento">Qual a capa do evento?</Label>

                    <CampoInput
                        type="text"
                        id='capaEvento'
                        placeholder="http://...."
                        name="capa"></CampoInput>

                </CampoDeFormulario>



                <CampoDeFormulario>
                    <Label htmlFor="dataEvento">Qual a data do evento?</Label>

                    <CampoInput
                        type="date"
                        id='dataEvento'
                        placeholder="Summer dev hits"
                        name="dataEvento"></CampoInput>

                </CampoDeFormulario>
                <CampoDeFormulario>

                    <Label htmlFor="temaEvento">Qual o tema do evento?</Label>
                    <ListaSuspensa id="temaEvento" name="temaEvento" itens={tema} />

                </CampoDeFormulario>
            </div>
            <div className="acoes">
                <Botao type="submit">Criar evento</Botao>
            </div>


        </form>
    )
}