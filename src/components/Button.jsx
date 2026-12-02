const VARIANTS = {
  primary: 'bg-forest text-card hover:bg-forest/90',
  secondary: 'bg-card text-ink border border-rule hover:bg-strip',
  ghost: 'text-forest hover:bg-forest/10',
}

const SIZES = {
  md: 'px-4 py-2.5 text-sm',
  sm: 'px-3 py-1.5 text-xs',
}

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const type = Tag === 'button' ? props.type ?? 'button' : undefined

  return (
    <Tag
      type={type}
      className={[
        'inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.08em] transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-50',
        VARIANTS[variant],
        SIZES[size],
        className,
      ].join(' ')}
      {...props}
    />
  )
}
