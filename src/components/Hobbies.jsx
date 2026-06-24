import * as Icons from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionTitle from "./SectionTitle";
import PlaceholderImage from "./PlaceholderImage";
import hobbies from "../data/hobbies";

function HobbyMedia({ hobby }) {
  if (hobby.media.type === "video") {
    return (
      <video
        className="h-full w-full object-cover"
        src={hobby.media.src}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }
  if (hobby.media.type === "image") {
    return <img src={hobby.media.src} alt={hobby.label} className="h-full w-full object-cover" />;
  }
  return <PlaceholderImage label={hobby.label} icon={hobby.icon} className="h-full w-full" />;
}

export default function Hobbies() {
  return (
    <section id="hobbies" className="bg-navy-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Beyond Engineering"
          title="Hobbies"
          description="A few things that keep me grounded outside of lab time and project deadlines."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((hobby, index) => {
            const Icon = Icons[hobby.icon];
            return (
              <ScrollReveal key={hobby.id} delay={index * 0.08}>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-800/60 backdrop-blur transition-transform hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden">
                    <HobbyMedia hobby={hobby} />
                  </div>
                  <div className="p-5">
                    <div className="mb-2 flex items-center gap-2">
                      {Icon ? <Icon className="h-4 w-4 text-cyan-400" /> : null}
                      <h3 className="font-display text-base font-bold text-ink-50">{hobby.label}</h3>
                    </div>
                    <p className="text-sm text-ink-400">{hobby.description}</p>
                    {hobby.books ? (
                      <ul className="mt-3 space-y-1 text-xs text-ink-400">
                        {hobby.books.map((book) => (
                          <li key={book}>· {book}</li>
                        ))}
                      </ul>
                    ) : null}
                    {hobby.peaks ? (
                      <p className="mt-3 text-xs text-ink-400">{hobby.peaks.join(" · ")}</p>
                    ) : null}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
