import Hero from "@/components/home/hero"
import Studies from "@/components/home/studies"
import Activity from "@/components/home/activity"
import Experience from "@/components/experience"
import TechStack from "@/components/tech-stack"
import Projects from "@/components/projects"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <article>
      <Hero />
      <Studies />
      <Experience />
      <Activity />
      <Projects />
      <TechStack />
      <Contact />
    </article>
  )
}
