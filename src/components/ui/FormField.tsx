import type { ReactNode } from 'react'

type Props = {
  label: string
  htmlFor: string
  children: ReactNode
  optional?: boolean
}

export function FormField({ label, htmlFor, children, optional }: Props) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-burgundy/70">
        {label}
        {optional ? (
          <span className="ml-1 normal-case tracking-normal text-ink/40">
            (optional)
          </span>
        ) : null}
      </span>
      {children}
    </label>
  )
}
