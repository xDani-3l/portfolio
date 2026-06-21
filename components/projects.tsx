import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"

const PROJECTS = [
  {
    image: "/images/server-survival.png",
    name: "iKoreX",
    type: "Survival Semi-Anárquico · Practice · Minijuegos",
    description:
      "Servidor en el que trabajo actualmente. Configuración de Survival Semi-Anárquico, modo Practice (PvP) y varios minijuegos, todo afinado para mantener un rendimiento estable.",
    tags: ["Paper", "EssentialsX", "LuckPerms", "WorldGuard"],
    current: true,
  },
  {
    image: "/images/server-skyblock.png",
    name: "Elyndor",
    type: "Survival Custom · SkyBlock Custom",
    description:
      "Setup completamente personalizado de Survival Custom y SkyBlock Custom con texturas propias, mobs custom y mecánicas únicas para crear una experiencia diferente.",
    tags: ["Purpur", "ItemsAdder", "MythicMobs", "ResourcePack"],
    current: false,
  },
  {
    image: "/images/server-minigames.png",
    name: "Y muchos más",
    type: "Vanilla · Minijuegos",
    description:
      "Entre muchos otros proyectos: lobbies con selector de minijuegos, redes con BungeeCord/Velocity y servidores Vanilla afinados al detalle.",
    tags: ["BungeeCord", "Velocity", "Spigot"],
    current: false,
  },
]

export function Projects() {
  return (
    <section id="proyectos" className="border-t-4 border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Proyectos"
          title="Servidores que he configurado"
          description="Una selección de redes y servidores en los que he trabajado de principio a fin."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <article key={project.name} className="flex flex-col bg-card pixel-box">
              <div className="relative aspect-video overflow-hidden border-b-4 border-border">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={`Vista del servidor ${project.name}`}
                  fill
                  className="object-cover pixelated transition-transform duration-300 hover:scale-105"
                />
                {project.current && (
                  <span className="absolute left-3 top-3 bg-primary px-2 py-1 font-pixel text-[10px] text-primary-foreground pixel-box-sm">
                    ACTUAL
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-pixel text-[10px] text-accent">{project.type}</p>
                <h3 className="mt-2 font-pixel text-xs leading-relaxed text-foreground">
                  {project.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
