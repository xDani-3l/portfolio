interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <span className="inline-block bg-secondary px-3 py-1.5 font-pixel text-[10px] text-secondary-foreground pixel-box-sm">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-pixel text-xl leading-relaxed text-foreground text-balance md:text-2xl md:leading-relaxed">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
      )}
    </div>
  )
}
