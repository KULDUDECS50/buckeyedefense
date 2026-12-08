import type { Metadata } from "next";
import Banner from "../components/Banner";
import photo from "../images/programs.jpg";
import SubpageCta from "../components/SubpageCta";

export const metadata: Metadata = { title: "Programs" };

const programs = [
  ["Technical briefings", "Focused sessions on the technologies reshaping defense — aerospace, autonomy, cyber, and more — explained for students from any background."],
  ["Defense tech discussions", "Open conversations on current events, emerging companies, and the questions shaping national security."],
  ["Career prep", "Workshops on finding roles, preparing applications, and understanding the paths into government, industry, and startups."],
  ["Speaker conversations", "Conversations with engineers, founders, and practitioners working across the defense ecosystem."],
];

export default function Programs() {
  return (
    <main className="subpage">
      <div className="container">
        <h1 className="section-title">What we do</h1>
        <p className="manifesto-p subpage-lead">Each semester we run sessions built for students across all majors — no prior defense or military experience required.</p>
        <Banner src={photo} alt="ASCII rendering of an Ohio State engineering building" />
        <ol>
          {programs.map(([t, d], i) => (
            <li key={t} className="list-row reveal-fade">
              <span className="list-meta">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="list-title">{t}</h2>
                <p className="list-desc">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <SubpageCta line="Get meeting dates and invites through the interest form." />
      </div>
    </main>
  );
}
