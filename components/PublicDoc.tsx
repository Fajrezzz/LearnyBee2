import { Card } from '@/components/ui/Card';

export type DocSection = { heading: string; paragraphs?: string[]; list?: string[] };

export function PublicDoc({ sections, updated = '14 Desember 2026' }: { sections: DocSection[]; updated?: string }) {
  return (
    <section className="container-page py-10 sm:py-14">
      <div className="grid gap-6 lg:grid-cols-[0.28fr_0.72fr]">
        <nav aria-label="Daftar isi" className="lg:sticky lg:top-24 lg:self-start">
          <Card className="card-pad">
            <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Daftar isi</p>
            <ol className="mt-2 space-y-1">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#bagian-${index + 1}`} className="block rounded-lg px-1.5 py-1 text-xs text-ink/70 hover:bg-lavender hover:text-purple-deep">
                    {index + 1}. {section.heading}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-3 border-t border-line pt-2 text-[0.65rem] text-ink/50">Diperbarui {updated}</p>
          </Card>
        </nav>
        <article className="space-y-4">
          {sections.map((section, index) => (
            <Card key={section.heading} className="card-pad scroll-mt-24" >
              <h2 id={`bagian-${index + 1}`} className="scroll-mt-24 font-serif text-lg font-semibold text-purple-deep">
                {index + 1}. {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 30)} className="mt-2 text-sm leading-relaxed text-ink/80">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-2 space-y-1.5">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink/80">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-purple" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          ))}
        </article>
      </div>
    </section>
  );
}
