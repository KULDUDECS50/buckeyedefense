import Link from "next/link";
import AsciiJets from "./AsciiJets";
import { JOIN_URL } from "./site";

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-wordmark" id="footer-wordmark">Buckeye Defense</div>
        </div>

        <div className="footer-body">
          <div>
            <p className="footer-mission">
              Our mission is to connect students across disciplines who are interested in defense, emerging technology, and national security — and to create a space where they can learn, engage, and build together.
            </p>
            <p className="footer-mission">
              Whether you&apos;re exploring policy, engineering, entrepreneurship, or public service, Buckeye Defense is your platform to turn interest into impact.
            </p>
          </div>

          <div>
            <div className="footer-links-cols">
              <div>
                <h3 className="footer-col-heading">Club</h3>
                <ul className="footer-link-list">
                  <li><Link href="/manifesto" className="footer-link">Manifesto</Link></li>
                  <li><Link href="/programs" className="footer-link">Programs</Link></li>
                  <li><Link href="/faq" className="footer-link">FAQ</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="footer-col-heading">Get involved</h3>
                <ul className="footer-link-list">
                  <li><a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="footer-link">Join</a></li>
                  <li><a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="footer-link">Contact</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-art-wrap">
        <AsciiJets />
      </div>

      <div className="container">
        <p className="footer-copy">© 2026 Buckeye Defense</p>
      </div>
    </footer>
  );
}
