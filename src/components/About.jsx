import ScrollReveal from "./ScrollReveal";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="bg-surface py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="About Me" title="Engineer, builder, and problem solver" />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
          <ScrollReveal delay={0.1} className="mx-auto w-full max-w-xs">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 shadow-glow">
              <img
                src="/assets/profile/me-profile.jpeg"
                alt="Elias Brendon Kufakunesu"
                className="h-full w-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="space-y-4 text-ink-muted">
            <p>
              I'm a Robotics & Mechatronics Engineering student/engineer focused on embedded systems, robotics,
              automation, UI design, AI vision, CAD, and product prototyping. I enjoy taking a project from a
              rough idea all the way to a working prototype — wiring up the hardware, writing the firmware,
              designing the enclosure, and building the interface that ties it all together.
            </p>
            <p>
              My work spans final-year embedded hardware projects, university robotics units, an industrial
              automation internship, and applied AI vision systems. Across all of them, the common thread is
              the same: combining mechanical design, electronics, and software into systems that actually work
              in the real world, not just in simulation.
            </p>
            <p>
              Outside of engineering, I fly drones, ride, go-kart, hike, and read — see the{" "}
              <a href="#hobbies" className="font-semibold text-accent hover:underline">
                Hobbies section
              </a>{" "}
              below.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
