import { STATUS, ADOPTION_STATUS } from '../lib/constants'

const COLORS = {
  [STATUS.NEW]: 'bg-amber-100 text-amber-800',
  [STATUS.IN_HANDLING]: 'bg-sky-100 text-sky-800',
  [STATUS.IN_CARE]: 'bg-violet-100 text-violet-800',
  [STATUS.READY]: 'bg-emerald-100 text-emerald-800',
  [ADOPTION_STATUS.PENDING]: 'bg-amber-100 text-amber-800',
}

export default function Badge({ children, className = '' }) {
  const color = COLORS[children] ?? 'bg-ink/10 text-ink/70'

  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        color,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
