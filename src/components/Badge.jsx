import { STATUS, ADOPTION_STATUS } from '../lib/constants'

const STYLES = {
  [STATUS.NEW]: 'border-stamp text-stamp',
  [STATUS.IN_HANDLING]: 'border-ink text-ink',
  [STATUS.IN_CARE]: 'border-ink/40 text-muted',
  [STATUS.READY]: 'border-forest text-forest',
  [ADOPTION_STATUS.PENDING]: 'border-stamp text-stamp',
}

export default function Badge({ children, date, className = '' }) {
  const style = STYLES[children] ?? 'border-muted/50 text-muted'

  return (
    <span
      className={[
        'inline-block -rotate-2 border-2 bg-card px-2.5 py-1 text-center font-display text-[10px] font-bold uppercase leading-none tracking-[0.12em]',
        style,
        className,
      ].join(' ')}
    >
      <span className="block">{children}</span>
      {date ? (
        <span className="mt-1 block font-sans text-[8px] font-medium tracking-[0.1em] tabular-nums opacity-80">
          {date}
        </span>
      ) : null}
    </span>
  )
}
