
import { useState } from 'react'
import './App.css'
import { Banner } from './Componentes/Banner/banner'
import { FormularioDeEvento } from './Componentes/FormularioDeEvento'
import { Tema } from './Componentes/Tema'
import { CardEvento } from './Componentes/CardEvento'
//no react, componentes são funções
//props é um objeto
//props.AlgumaCoisa









function App() {

  
  const tema = [
    {
      id: 1,
      nome: 'front-end'
    },
    {
      id: 2,
      nome: 'back-end'
    },
    {
      id: 3,
      nome: 'devops'
    },
    {
      id: 4,
      nome: 'inteligência artificial'
    },
    {
      id: 5,
      nome: 'data science'
    },
    {
      id: 6,
      nome: 'cloud'
    },
  ]

 
  const [eventos, setEventos] = useState([{
    capa:'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
    tema:tema[0],
    data: new Date(),
    titulo: 'React é vida',
  }])

  function adicionarEvento(evento) {
    // eventos.push(evento)
    // console.log(eventos)

    setEventos([...eventos, evento])
  }

  return (

    <main>
      <header>
        <img src="/logo.png"></img>
      </header>
      <Banner />
      <FormularioDeEvento tema={tema} aoSubmeter={adicionarEvento} />
      <section className="container">
        {tema.map(function (tema) {

          if(!eventos.some(function(evento){
            return evento.tema.id == tema.id
          })){

            return null
          }
        return (
          <section key={tema.id}>
            <Tema props={tema} />
            <div className="eventos">
                {eventos
                .filter(function(evento){
                    return evento.tema.id == tema.id
                })
                .map(function (evento, index) {

               return  <CardEvento  evento={evento} key ={index}/>
            })}
            </div>
            
           
          </section>
        )
      })}
      </section>
      
     


    </main>

  )
}

export default App
