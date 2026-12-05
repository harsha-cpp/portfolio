import { ChefHat, Github, Instagram, Linkedin, Mail, type LucideProps } from "lucide-react"

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  )
}

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram,
  CodeChef: ChefHat,
  Email: Mail,
}

export default function SocialIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  if (name === "X") return <XLogo className={`${className} scale-[0.85]`} />
  const Icon = ICONS[name]
  return Icon ? <Icon className={className} strokeWidth={1.75} aria-hidden="true" /> : null
}
