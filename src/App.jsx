import Header from './assets/components/Header.jsx'
import Footer from './assets/components/Footer.jsx'
import Botao from './assets/components/BotaoContador.jsx'
import Prato from './assets/components/Prato.jsx'
import Bebida from './assets/components/Bebida.jsx'


function App() {
  return (
   <>
   <Header/>
   <div>
    <h1>Olá, Mundo React!</h1>
    <p>Esperando o App.js</p>
   </div>
   <div>
    <h2>Testando novos elementos</h2>
    <p>Esperando o App.js</p>
   </div>
   <div>
    <h3>Pratos</h3>
      <Prato/>
    <h3>Bebidas</h3>
    <Bebida/>
   </div>
   <Botao/>
   <Footer/>
   </>
  )
}

export default App
