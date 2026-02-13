

import './index.css'
import { Hero } from './components/Hero'
import { Header } from './components/Header'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { About } from './components/About'
function App() {

  return (
    <div className='App'>
      <Header/>
      <Hero/>
      <About/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
