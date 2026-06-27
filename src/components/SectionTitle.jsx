import ScrollReveal from "./ScrollReveal";

export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <ScrollReveal className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-ink-muted">{description}</p> : null}
    </ScrollReveal>
  );
}
