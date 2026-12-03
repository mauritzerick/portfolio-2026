import { now } from "@/content/now";

export function NowSection() {
  return (
    <section id="now" className="now-band mt-24 scroll-mt-20" aria-labelledby="now-title">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="meta flex items-center gap-3">
          <span className="now-dot" aria-hidden="true" />
          Now · living snapshot
        </p>
        <h2 id="now-title" className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">
          What I&apos;m exploring right now.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#93a3b5]">
          A short list that changes as my attention does. Last tuned December 2026.
        </p>
        <ul className="mt-8">
          {now.map((item, index) => (
            <li
              key={item.id}
              className="flex items-center gap-4 border-b border-white/15 py-4"
            >
              <span
                className="signal"
                style={{ ["--signal-shift" as string]: `${index * 0.18}s` }}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
                <span />
              </span>
              <span>
                <span className="block text-base">{item.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-[#93a3b5]">
                  {item.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
