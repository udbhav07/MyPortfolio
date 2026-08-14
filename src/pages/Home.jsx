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
import usePageMeta from '../hooks/usePageMeta.js'

// kept identical to the static tags in index.html, so navigating back here
// restores exactly what a crawler saw on first load
export default function Home() {
  usePageMeta({
    title: 'Udbhav Sai Kukkadapu — Software Engineer | IIT (ISM) Dhanbad',
    description:
      'Udbhav Sai Kukkadapu — Computer Science undergrad at IIT (ISM) Dhanbad and Amazon Pay SDE intern. Creator of foldrive, a two-way Google Drive sync CLI. Projects, experience and travels.',
  })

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
