import Hero from '../sections/Hero.jsx'
import Education from '../sections/Education.jsx'
import Experience from '../sections/Experience.jsx'
import Projects from '../sections/Projects.jsx'
import Skills from '../sections/Skills.jsx'
import Achievements from '../sections/Achievements.jsx'
import Leadership from '../sections/Leadership.jsx'
import Hobbies from '../sections/Hobbies.jsx'
import Contact from '../sections/Contact.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Home() {
  return (
    <main>
      <Hero />
      <Reveal>
        <Education />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Achievements />
      </Reveal>
      <Reveal>
        <Leadership />
      </Reveal>
      <Reveal>
        <Hobbies />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  )
}
