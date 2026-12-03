import { now } from "@/content/now";

export function NowSection() {
  return (
    <section id="now" className="home-band now-band" aria-labelledby="now-title">
      <div className="site-wrap now-grid">
        <div>
          <span className="meta now-live">
            <span className="now-dot" aria-hidden="true" />
            Now · living snapshot
          </span>
          <h2 id="now-title" className="home-h2">
            What I’m exploring right now.
          </h2>
          <p className="home-intro">
            A short list that changes as my attention does. Last tuned December 2026.
          </p>
        </div>
        <ul className="nowlist">
          {now.map((item, index) => (
            <li key={item.id} style={{ ["--d" as string]: `${index * 0.6}s` }}>
              <span className="nowbar" aria-hidden="true" />
              <div>
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
