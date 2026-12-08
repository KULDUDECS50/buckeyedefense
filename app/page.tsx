import Link from "next/link";
import { JOIN_URL, PARTNERS } from "./components/site";
import FaqList from "./components/FaqList";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-field-wrap" role="img" aria-label="Animated light-grey dot-matrix and ASCII character field behind the headline">
          <canvas id="hero-canvas" suppressHydrationWarning></canvas>
        </div>
        <div className="container hero-content">
          <h1 className="hero-headline">
            <span className="hero-line-clip"><span className="hero-line-inner">Building the next generation</span></span>
            <span className="hero-line-clip"><span className="hero-line-inner">of defense talent at</span></span>
            <span className="hero-line-clip"><span className="hero-line-inner">Ohio State.</span></span>
          </h1>
          <p className="hero-sub">A student-led community for defense education, emerging technology, and careers in national security.</p>
          <div className="hero-actions">
            <a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Join Buckeye Defense</a>
            <Link href="/manifesto" className="btn-secondary">Read the Manifesto</Link>
          </div>
        </div>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="container">
          <div className="manifesto-inner">
            <p className="manifesto-p reveal-fade">Buckeye Defense is a student organization dedicated to education, innovation, and leadership in the field of defense. We give students a place to explore, engage with, and help shape the evolving landscape of modern security.</p>
            <p className="manifesto-p reveal-fade" style={{ transitionDelay: "150ms" }}>Our aim is to foster critical thinking, cross-disciplinary dialogue, and real-world impact in national security technology and strategy.</p>
          </div>
        </div>
      </section>

      <section className="vision" id="vision">
        <div className="container vision-grid">
          <div className="vision-emblem-wrap" role="img" aria-label="Dithered dot-matrix ring emblem">
            <canvas id="emblem-canvas" suppressHydrationWarning></canvas>
          </div>
          <div className="vision-text-col reveal-simple">
            <div className="short-rule" aria-hidden="true"></div>
            <p className="section-mono-label">OUR VISION</p>
            <p className="vision-statement">Every Ohio State student who could build, study, or serve in national security should know the path exists — and have a community that helps them take it.</p>
          </div>
        </div>
      </section>

      <section className="who-we-are" id="who-we-are">
        <div className="container">
          <div className="who-col reveal-fade">
            <h2 className="who-heading">Who we are</h2>
            <div className="who-rule" aria-hidden="true"></div>
            <p className="who-copy">Buckeye Defense connects students across disciplines who are interested in defense, emerging technology, and national security. The club hosts programming, discussions, and opportunities for members to learn from guests, explore career paths, and stay informed about developments in the field.</p>
          </div>
        </div>
      </section>

      <section className="partners" id="partners">
        <div className="container">
          <div className="short-rule" aria-hidden="true"></div>
          <p className="section-mono-label">SUPPORTED BY</p>
          <h2 className="section-title partners-title">Partners</h2>
          <p className="partners-copy reveal-fade">Buckeye Defense works with organizations across government, the military, industry, research, and Ohio State. Their support funds student projects and connects members with mentors working on real defense problems.</p>
          <div className="partners-marquee reveal-fade">
            <ul className="partners-track">
              {[...PARTNERS, ...PARTNERS].map((p, i) => {
                const dup = i >= PARTNERS.length;
                return (
                  <li key={`${p.short}-${i}`} className="partner-item" aria-hidden={dup || undefined}>
                    <a
                      href={p.href}
                      target={p.href ? "_blank" : undefined}
                      rel={p.href ? "noopener noreferrer" : undefined}
                      tabIndex={dup ? -1 : undefined}
                      className="partner-link"
                      title={p.name}
                    >
                      {p.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="partner-logo" src={p.logo.src} width={p.logo.width} height={p.logo.height} alt={dup ? "" : p.name} />
                      ) : (
                        <span className="partner-short">{p.short}</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="updates" id="updates">
        <div className="container">
          <div className="short-rule" aria-hidden="true"></div>
          <div className="updates-head-row">
            <h2 className="section-title">Updates</h2>
            <a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Join</a>
          </div>
          <ul className="updates-ledger">
            <li className="update-row">
              <span className="update-meta">Announcement</span>
              <span className="update-code">BD-100</span>
              <span className="update-title">Buckeye Defense launches</span>
            </li>
            <li className="update-row" style={{ transitionDelay: "80ms" }}>
              <span className="update-meta">Membership</span>
              <span className="update-code">BD-101</span>
              <span className="update-title">Interest form now open</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="container">
          <div className="short-rule" aria-hidden="true"></div>
          <h2 className="section-title faq-title">FAQ</h2>
          <FaqList />
        </div>
      </section>
    </main>
  );
}
