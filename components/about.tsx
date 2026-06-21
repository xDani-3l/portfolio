import Image from "next/image"
import { Check } from "lucide-react"

const HIGHLIGHTS = [
  "Configuración limpia y documentada",
  "Optimización real de TPS y RAM",
  "Comunicación constante por Discord",
  "Entregas a tiempo y soporte post-entrega",
]

export function About() {
  return (
    <section id="sobre-mi" className="border-t-4 border-border py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative flex aspect-square items-center justify-center bg-card p-8 pixel-box">
            <Image
              src="/images/logo.png"
              alt="Logo de xDani3l"
              fill
              className="object-contain p-8 pixelated"
            />
          </div>
          <span className="absolute -bottom-4 -right-2 bg-accent px-4 py-2 font-pixel text-[10px] text-accent-foreground pixel-box-sm">
            ¡Listo para construir!
          </span>
        </div>

        <div>
          <span className="inline-block bg-secondary px-3 py-1.5 font-pixel text-[10px] text-secondary-foreground pixel-box-sm">
            Sobre mí
          </span>
          <h2 className="mt-4 font-pixel text-xl leading-relaxed text-foreground text-balance md:text-2xl md:leading-relaxed">
            Configurador apasionado por Minecraft
          </h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Llevo más de 5 años metido en el mundo de los servidores de
              Minecraft. Empecé montando mi propio servidor con amigos y terminé
              ayudando a comunidades enteras a poner sus servidores en marcha.
            </p>
            <p>
              Conozco a fondo el ecosistema de Paper, Spigot, Bungee y los plugins
              más usados. Mi obsesión es que todo quede ordenado, optimizado y fácil
              de mantener, para que tú solo te preocupes de hacer crecer tu
              comunidad.
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                <span className="flex size-6 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
