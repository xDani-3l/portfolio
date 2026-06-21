import { MessageCircle } from "lucide-react"
import { CopyDiscord } from "@/components/copy-discord"

const DISCORD_USER = "xDani3l"

export function Contact() {
  return (
    <section id="contacto" className="border-t-4 border-border py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <div className="bg-card p-8 text-center pixel-box md:p-12">
          <span className="inline-flex size-14 items-center justify-center bg-primary text-primary-foreground pixel-box-sm">
            <MessageCircle className="size-7" aria-hidden="true" />
          </span>

          <h2 className="mt-6 font-pixel text-xl leading-relaxed text-foreground text-balance md:text-2xl md:leading-relaxed">
            ¿Listo para mejorar tu servidor?
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground text-pretty">
            Escríbeme por Discord y cuéntame tu proyecto. Te respondo lo antes
            posible para hablar de lo que necesitas.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">
            <CopyDiscord username={DISCORD_USER} />

            <a
              href={`https://discord.com/users/${DISCORD_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary px-6 py-3 font-pixel text-xs text-primary-foreground pixel-btn"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {`@${DISCORD_USER}`}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
