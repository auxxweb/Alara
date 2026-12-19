import { Fragment } from 'react'
import { Link } from 'react-router-dom'

const LINK = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g

const linkClass =
  'font-medium text-burgundy underline decoration-burgundy/40 underline-offset-4 hover:decoration-burgundy'

function withBold(text: string) {
  // odd parts sit between ** markers
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) =>
      i % 2 ? (
        <strong key={i} className="font-semibold text-burgundy-deep">
          {part}
        </strong>
      ) : (
        part
      ),
    )
}

/** Renders plain text, turning [label](/path) or [label](https://…) into links and **text** into bold. */
export function RichText({ text }: { text: string }) {
  // split() with two capture groups yields: text, label, href, text, label, href, ...
  const parts = text.split(LINK)
  return (
    <>
      {parts.map((part, i) => {
        if (i % 3 === 2) return null
        if (i % 3 === 1) {
          const href = parts[i + 1]
          return href.startsWith('https://') ? (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener"
              className={linkClass}
            >
              {part}
            </a>
          ) : (
            <Link key={i} to={href} className={linkClass}>
              {part}
            </Link>
          )
        }
        return <Fragment key={i}>{withBold(part)}</Fragment>
      })}
    </>
  )
}
