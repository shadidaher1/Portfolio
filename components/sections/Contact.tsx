import { Reveal } from "@/components/Reveal";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <header className="flex items-end justify-between border-b border-line pb-4">
        <h2 className="font-display text-sm uppercase tracking-label text-muted">04 — contact</h2>
        <span className="text-xs text-muted">open to work</span>
      </header>

      <Reveal>
        <p className="mt-8 max-w-lg text-base leading-relaxed text-muted">
          Open to backend &amp; security engineering roles and collaborations. The fastest way to
          reach me:
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="link-underline mt-6 block w-fit break-all font-display text-3xl font-bold leading-tight sm:text-5xl"
        >
          {profile.email}
        </a>

        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            github / {profile.githubHandle}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            linkedin / {profile.linkedinHandle}
          </a>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="link-underline">
            download cv ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}
