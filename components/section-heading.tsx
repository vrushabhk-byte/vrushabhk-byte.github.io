export function SectionHeading({
  label,
  title,
  description,
}: {
  label: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
        <span className="h-px w-6 bg-primary/50" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground text-balance md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
