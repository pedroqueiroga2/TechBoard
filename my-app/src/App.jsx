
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

  const eventos = [{
    capa:'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
    tema:tema[0],
    data: new Date(),
    titulo: 'React é vida',
  }]

  return (

    <main>
      <header>
        <img src="/logo.png"></img>
      </header>
      <Banner />
      <FormularioDeEvento tema={tema}/>
      {tema.map(function (item) {
        return (
          <section key={item.id}>
            <Tema props={item} />
            <CardEvento  evento={eventos[0]}/>
          </section>
        )
      })}
     


    </main>

  )
}

export default App
