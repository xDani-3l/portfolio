import { Puzzle, Gauge, Boxes, Users, ScrollText, Wrench } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const SERVICES = [
  {
    icon: Puzzle,
    title: "Configuración de Plugins",
    description:
      "Instalación y ajuste fino de plugins como LuckPerms, EssentialsX, WorldGuard y más, adaptados a tu servidor.",
  },
  {
    icon: Gauge,
    title: "Optimización de Rendimiento",
    description:
      "Ajustes de Paper/Purpur, flags de la JVM y limpieza de entidades para mantener 20 TPS estables sin lag.",
  },
  {
    icon: Boxes,
    title: "Setups Completos",
    description:
      "Servidores Survival, SkyBlock, Minijuegos o Roleplay listos para abrir, con economía, ranks y permisos.",
  },
  {
    icon: Users,
    title: "Sistemas de Ranks",
    description:
      "Jerarquías de permisos, prefijos en el chat y recompensas por rango integradas con tu store o Discord.",
  },
  {
    icon: ScrollText,
    title: "Migración y Backups",
    description:
      "Traslado seguro de mundos y datos entre versiones, con sistemas de respaldo automáticos.",
  },
  {
    icon: Wrench,
    title: "Soporte y Mantenimiento",
    description:
      "Actualizaciones de versión, resolución de bugs y soporte continuo para que nunca te quedes atascado.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="border-t-4 border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Servicios"
          title="Lo que puedo hacer por tu servidor"
          description="Desde un solo plugin hasta un servidor entero configurado de cero, me encargo de toda la parte técnica."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group bg-card p-6 pixel-box transition-transform hover:-translate-y-1"
            >
              <span className="mb-4 flex size-12 items-center justify-center bg-primary text-primary-foreground pixel-box-sm">
                <service.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mb-2 font-pixel text-xs leading-relaxed text-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
