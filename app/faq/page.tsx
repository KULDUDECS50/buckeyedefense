import type { Metadata } from "next";
import Banner from "../components/Banner";
import photo from "../images/faq.jpg";
import SubpageCta from "../components/SubpageCta";
import FaqList from "../components/FaqList";

export const metadata: Metadata = { title: "FAQ" };

export default function Faq() {
  return (
    <main className="subpage">
      <div className="container">
        <h1 className="section-title">Questions</h1>
        <Banner src={photo} alt="ASCII rendering of Mirror Lake on the Ohio State campus" />
        <FaqList />
        <SubpageCta line="Still have questions? Reach us through the interest form." />
      </div>
    </main>
  );
}
