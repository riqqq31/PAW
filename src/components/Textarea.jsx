export default function Textarea({
  id,
  label,
  error,
  hint,
  rows = 4,
  className = '',
  ...props
}) {
  return (
    <div className={className}>
      {label ? (
        <label
          htmlFor={id}
          className="mb-1 block font-display text-[10px] font-bold uppercase tracking-[0.14em] text-muted"
        >
          {label}
        </label>
      ) : null}
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={[
          'w-full resize-y border bg-card px-3 py-2.5 text-sm text-ink placeholder:text-muted/60',
          error ? 'border-stamp' : 'border-rule',
        ].join(' ')}
        {...props}
      />
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-stamp">
          {error}
        </p>
      ) : null}
    </div>
  )
}
