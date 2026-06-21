import Image from "next/image"
import { Server, Zap, ShieldCheck } from "lucide-react"

const STATS = [
  { icon: Server, value: "15+", label: "Servidores configurados" },
  { icon: Zap, value: "5 años", label: "De experiencia" },
  { icon: ShieldCheck, value: "100%", label: "Optimización TPS" },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/minecraft-hero.png"
          alt="Paisaje de Minecraft al atardecer con colinas de bloques y árboles"
          fill
          priority
          className="object-cover pixelated"
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24 md:px-6 md:py-36">
        <span className="bg-secondary px-3 py-1.5 font-pixel text-[10px] text-secondary-foreground pixel-box-sm">
          Configurador de Servidores
        </span>

        <h1 className="max-w-3xl font-pixel text-2xl leading-relaxed text-foreground text-balance md:text-4xl md:leading-relaxed">
          Construyo y optimizo
          <span className="text-primary"> servidores de Minecraft</span> que tus
          jugadores van a amar.
        </h1>

        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
          Hola, soy <span className="font-semibold text-foreground">xDani3l</span>.
          Me dedico a configurar plugins, optimizar el rendimiento y crear setups
          completos para que tu comunidad funcione sin lag y sin dolores de cabeza.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#contacto"
            className="bg-primary px-6 py-3 font-pixel text-xs text-primary-foreground pixel-btn"
          >
            Contáctame
          </a>
          <a
            href="#proyectos"
            className="bg-accent px-6 py-3 font-pixel text-xs text-accent-foreground pixel-btn"
          >
            Ver proyectos
          </a>
        </div>

        <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 bg-card px-4 py-4 pixel-box"
            >
              <span className="flex size-10 items-center justify-center bg-primary text-primary-foreground">
                <stat.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-pixel text-sm text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
