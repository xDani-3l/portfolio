"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

export function CopyDiscord({ username }: { username: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(username)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-3 bg-secondary px-5 py-3 text-secondary-foreground pixel-box-sm"
      aria-label={`Copiar usuario de Discord ${username}`}
    >
      <span className="font-pixel text-xs">{username}</span>
      {copied ? (
        <Check className="size-4 text-primary" aria-hidden="true" />
      ) : (
        <Copy className="size-4 text-muted-foreground" aria-hidden="true" />
      )}
      <span className="sr-only">{copied ? "Copiado" : "Copiar"}</span>
    </button>
  )
}
