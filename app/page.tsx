import Hero from "@/components/home/hero"
import Activity from "@/components/home/activity"
import Approach from "@/components/home/approach"
import Experience from "@/components/experience"
import TechStack from "@/components/tech-stack"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Interfaces from "@/components/home/studies"

export default function Home() {
  return (
    <article>
      <Hero />
      <Projects />
      <Experience />
      <Approach />
      <Activity />
      <TechStack />
      <Interfaces />
      <Contact />
    </article>
  )
}
