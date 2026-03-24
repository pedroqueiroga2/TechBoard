import { CampoDeFormulario } from '../CampoDeFormulario'
import { TituloFormulario } from '../TituloFormulario'
import { Label } from '../Label'
import { CampoInput } from '../Input'
import { Botao } from '../Botao'
import { ListaSuspensa } from '../ListaSuspensa'


import './formulario-de-evento.estilo.css'
export function FormularioDeEvento() {

    return (
        <form className="form-evento">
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
                    <Label htmlFor="temaEvento">Qual a data do evento?</Label>

                    <CampoInput
                        type="date"
                        id='temaEvento'
                        placeholder="Summer dev hits"
                        name="temaEvento"></CampoInput>

                </CampoDeFormulario>
                <CampoDeFormulario>

                    <Label htmlFor="temaEvento">Qual a data do evento?</Label>
                    <ListaSuspensa />

                </CampoDeFormulario>
            </div>
            <div className="acoes">
                <Botao type="submit">Criar evento</Botao>
            </div>


        </form>
    )
}