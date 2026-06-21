import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t-4 border-border bg-card py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Logo de xDani3l"
            width={32}
            height={32}
            className="size-8 pixelated"
          />
          <span className="font-pixel text-xs text-foreground">xDani3l</span>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          Configurador de Servidores de Minecraft · Hecho con bloques y café
        </p>
        <p className="text-xs text-muted-foreground">
          {`© ${new Date().getFullYear()} xDani3l`}
        </p>
      </div>
    </footer>
  )
}
