'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ArrowLink, Reveal, SectionHeading } from '@/components/site/primitives'
import { projectCategories, projects, type Project } from '@/lib/site'
import { cn } from '@/lib/utils'

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project) {
      setIndex(0)
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  const count = project?.gallery.length ?? 0
  const step = (d: number) => setIndex((i) => (i + d + count) % count)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-dialog-title"
      className="m-auto w-[min(1100px,calc(100%-2rem))] max-w-none bg-card p-0 text-foreground backdrop:bg-navy/85 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="grid lg:grid-cols-5">
          <div className="relative aspect-[4/3] bg-navy lg:col-span-3 lg:aspect-auto lg:min-h-[560px]">
            <Image
              key={project.gallery[index]}
              src={project.gallery[index]}
              alt={`${project.title} — photo ${index + 1} of ${count}`}
              fill
              sizes="(min-width: 1024px) 660px, 100vw"
              className="object-contain"
            />
            {count > 1 && (
              <div className="absolute bottom-4 left-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="flex size-11 items-center justify-center bg-navy text-navy-foreground hover:bg-gold hover:text-navy"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="flex size-11 items-center justify-center bg-navy text-navy-foreground hover:bg-gold hover:text-navy"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
                <span className="flex items-center bg-navy/80 px-3 text-sm text-navy-foreground" aria-live="polite">
                  {index + 1} / {count}
                </span>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-5 p-7 lg:col-span-2 lg:p-10">
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">{project.category}</p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="-m-2 flex size-10 items-center justify-center text-navy hover:text-forest"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <h3 id="project-dialog-title" className="font-heading text-3xl font-bold leading-tight text-navy">
              {project.title}
            </h3>
            <p className="w-fit bg-muted px-3 py-1 text-sm font-medium text-navy">Status: {project.status}</p>
            <p className="leading-relaxed text-muted-foreground">{project.description}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Project location and beneficiary details are shared with partners on request.
            </p>
            <div className="mt-auto pt-4">
              <ArrowLink href="/contact#quote" variant="navy">
                Discuss a Similar Project
              </ArrowLink>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function ProjectsGallery({ withFilters = true, limit }: { withFilters?: boolean; limit?: number }) {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>('All')
  const [active, setActive] = useState<Project | null>(null)

  const filtered = projects.filter((p) => filter === 'All' || p.category === filter)
  const visible = limit ? filtered.slice(0, limit) : filtered

  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Our Projects" title="Projects That Make a Difference." className="max-w-3xl" />
          {limit && (
            <Reveal>
              <ArrowLink href="/projects" variant="outline-dark">
                View All Projects
              </ArrowLink>
            </Reveal>
          )}
        </div>

        {withFilters && (
          <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  'border px-4 py-2.5 text-sm font-medium transition-colors',
                  filter === c
                    ? 'border-navy bg-navy text-navy-foreground'
                    : 'border-border bg-card text-navy hover:border-navy',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <motion.ul layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.li
                layout
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={cn(i === 0 && !withFilters && 'md:col-span-2 lg:row-span-2')}
              >
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  aria-haspopup="dialog"
                  className="group relative block h-full min-h-80 w-full overflow-hidden bg-navy text-left"
                >
                  <Image
                    src={withFilters && p.innerCover ? p.innerCover : p.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                  <div className="relative flex h-full min-h-80 flex-col justify-end gap-3 p-6">
                    <span className="w-fit bg-gold px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
                      {p.status}
                    </span>
                    <h3 className="font-heading text-2xl font-bold leading-tight text-navy-foreground">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-navy-foreground/75">{p.summary}</p>
                    <span className="mt-1 flex items-center gap-2 text-sm font-semibold text-gold">
                      View details
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectDialog project={active} onClose={() => setActive(null)} />
    </section>
  )
}
