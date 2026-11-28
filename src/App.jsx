import DocHeader from './components/DocHeader.jsx'
import Nav from './components/Nav.jsx'
import About from './components/About.jsx'
import Career from './components/Career.jsx'
import Goals from './components/Goals.jsx'
import WorkPortfolio from './components/WorkPortfolio.jsx'
import Artifacts from './components/Artifacts.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import GitHubActivity from './components/GitHubActivity.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main" className="page">
        <div id="top" />
        <DocHeader />
        <About />
        <Career />
        <Goals />
        <WorkPortfolio />
        <Projects />
        <Artifacts />
        <Skills />
        <section id="github" className="section">
          <h2 className="section-heading">GitHub activity</h2>
          <div className="mt-8">
            <GitHubActivity username="tfishhy" />
          </div>
        </section>
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
