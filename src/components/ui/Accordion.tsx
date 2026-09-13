import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export type AccordionItem = {
  id: string
  question: string
  answer: string
}

type Props = {
  items: AccordionItem[]
  className?: string
}

export function Accordion({ items, className = '' }: Props) {
  const [openIds, setOpenIds] = useState<string[]>([])
  const baseId = useId()

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  return (
    <div className={['divide-y divide-burgundy/10 border-y border-burgundy/10', className].join(' ')}>
      {items.map((item) => {
        const open = openIds.includes(item.id)
        const buttonId = `${baseId}-${item.id}-button`
        const panelId = `${baseId}-${item.id}-panel`

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span className="font-serif text-xl text-burgundy-deep md:text-2xl">
                  {item.question}
                </span>
                <ChevronDown
                  className={[
                    'h-5 w-5 shrink-0 text-champagne transition-transform duration-300',
                    open ? 'rotate-180' : '',
                  ].join(' ')}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={
                open
                  ? 'pb-5 pr-8'
                  : 'pointer-events-none h-0 overflow-hidden opacity-0'
              }
            >
              <p className="text-sm leading-relaxed text-ink/70 md:text-base">
                {item.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
