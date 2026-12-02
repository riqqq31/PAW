export default function Select({
  id,
  label,
  error,
  options = [],
  placeholder,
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
      <select
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={[
          'w-full border bg-card px-3 py-2.5 text-sm text-ink',
          error ? 'border-stamp' : 'border-rule',
        ].join(' ')}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-stamp">
          {error}
        </p>
      ) : null}
    </div>
  )
}
