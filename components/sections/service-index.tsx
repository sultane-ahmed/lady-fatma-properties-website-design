import { services } from '@/lib/site'

export function ServiceIndex() {
  return (
    <nav
      aria-label="Jump to a service"
      className="sticky top-20 z-30 border-b border-border bg-background/95 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 lg:px-8">
        {services.map((s) => {
          const Icon = s.icon
          return (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="flex items-center gap-2 border-b-2 border-transparent px-3 py-4 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-forest"
              >
                <Icon className="size-4 text-forest" aria-hidden="true" />
                {s.title}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
