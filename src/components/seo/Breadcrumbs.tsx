import { Link } from 'react-router-dom'

export type Crumb = { name: string; path?: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (!items.length) return null

  return (
    <nav
      aria-label="Breadcrumb"
      className="section-pad border-b border-burgundy/10 bg-ivory/80 py-3"
    >
      <ol className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-burgundy/55">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden>/</span> : null}
              {last || !item.path ? (
                <span className="text-burgundy/80">{item.name}</span>
              ) : (
                <Link to={item.path} className="hover:text-burgundy">
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
