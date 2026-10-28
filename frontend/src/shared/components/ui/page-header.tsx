export function PageHeader({
  heading,
  description,
  children,
}: {
  heading?: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        {heading && (
          <h1 className="text-2xl font-bold tracking-tight">{heading}</h1>
        )}
        {description && (
          <p className="text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      {children}
    </div>
  )
}
