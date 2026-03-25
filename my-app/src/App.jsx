
import './App.css'
import { Banner } from './Componentes/Banner/banner'
import { FormularioDeEvento } from './Componentes/FormularioDeEvento'
import { Tema } from './Componentes/Tema'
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


  return (

    <main>
      <header>
        <img src="/logo.png"></img>
      </header>
      <Banner />
      <FormularioDeEvento />
      <section>
        <Tema props={tema[0]} />
      </section>
      <section>
        <Tema props={tema[1]} />
      </section>
      <section>
        <Tema props={tema[2]} />
      </section>
      <section>
        <Tema props={tema[3]} />
      </section>
      <section>
      <Tema props={tema[4]} />
      </section>
      <section>
        <Tema props={tema[5]} />
      </section>


    </main>

  )
}

export default App
