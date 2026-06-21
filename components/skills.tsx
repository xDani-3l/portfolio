import { SectionHeading } from "@/components/section-heading"

const CATEGORIES = [
  {
    title: "Núcleos de Servidor",
    items: ["Paper", "Purpur", "Spigot", "BungeeCord", "Velocity"],
  },
  {
    title: "Plugins Esenciales",
    items: ["EssentialsX", "LuckPerms", "WorldGuard", "WorldEdit", "Vault", "PlaceholderAPI"],
  },
  {
    title: "Modalidades",
    items: ["Survival OP", "Vanilla", "Custom", "Semi-Anárquico"],
  },
  {
    title: "Optimización & Tools",
    items: ["Spark", "ClearLag", "Geyser"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="border-t-4 border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Plugins & Skills"
          title="Herramientas que domino"
          description="Trabajo con el stack más usado del ecosistema de Minecraft, siempre con las versiones más estables."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {CATEGORIES.map((category) => (
            <div key={category.title} className="bg-card p-6 pixel-box">
              <h3 className="mb-4 font-pixel text-xs text-primary">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground pixel-box-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
