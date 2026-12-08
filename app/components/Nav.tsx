"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { JOIN_URL } from "./site";

const links = [
  { href: "/manifesto", label: "Manifesto" },
  { href: "/programs", label: "Programs" },
  { href: "/faq", label: "FAQ" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-link" aria-label="Buckeye Defense home">
          <span>Buckeye Defense</span>
        </Link>
        <nav className="header-nav" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link" aria-current={path === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="nav-join">Join</a>
        </nav>
      </div>
    </header>
  );
}
