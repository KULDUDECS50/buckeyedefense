import type { Metadata } from "next";
import Banner from "../components/Banner";
import photo from "../images/manifesto.jpg";
import SubpageCta from "../components/SubpageCta";

export const metadata: Metadata = { title: "Manifesto" };

const tenets = [
  ["Defense is a discipline worth studying.", "National security shapes the world every student will graduate into. Understanding it — the technology, the policy, the stakes — should not be left to chance."],
  ["Builders belong here.", "The hardest problems in defense are engineering problems: autonomy, sensing, cyber, propulsion, manufacturing. We want the people who can solve them to know the field needs them."],
  ["Every major has a seat.", "Engineers, coders, policy students, economists, and historians see different parts of the same problem. The best conversations happen when they are in the same room."],
  ["Clarity over hype.", "We talk plainly about how the defense ecosystem works, where it is changing, and what careers inside it actually look like."],
  ["Students lead.", "Buckeye Defense is run by Ohio State students, for Ohio State students. If you want to build something here, you can."],
];

export default function Manifesto() {
  return (
    <main className="subpage">
      <div className="container">
        <h1 className="section-title">What we believe</h1>
        <p className="manifesto-p subpage-lead">We exist to bridge Ohio State and the defense sector through education, technical depth, and real career paths.</p>
        <Banner src={photo} alt="ASCII rendering of autumn hills in Ohio" />
        <ol>
          {tenets.map(([t, d], i) => (
            <li key={t} className="list-row reveal-fade">
              <span className="list-meta">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="list-title">{t}</h2>
                <p className="list-desc">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <SubpageCta line="If this sounds like you, we want to hear from you." />
      </div>
    </main>
  );
}
