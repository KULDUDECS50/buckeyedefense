"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Hides the bottom viewport fade once the footer scrolls into view. */
export default function FooterWatch() {
  const path = usePathname();
  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => {
      document.body.classList.toggle("at-footer", e.isIntersecting);
    });
    io.observe(footer);
    return () => io.disconnect();
  }, [path]);
  return null;
}
