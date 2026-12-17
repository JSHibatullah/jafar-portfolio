"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["about", "Tentang"],
  ["experience", "Pengalaman"],
  ["awards", "Prestasi"],
  ["work", "Karya"],
  ["intellectual-property", "HKI"],
  ["contact", "Kontak"],
] as const;

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [darkBackground, setDarkBackground] = useState(true);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section, main > footer"),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = headerRef.current;
      if (!header) return;
      const bounds = header.getBoundingClientRect();
      const sampleY = bounds.top + bounds.height / 2;
      const section = sections.find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= sampleY && rect.bottom > sampleY;
      });
      if (section)
        setDarkBackground(section.matches(".hero, .awards, .contact, footer"));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-theme={darkBackground ? "dark" : "light"}
    >
      <a className="brand" href="#top" aria-label="Kembali ke bagian atas">
        <span className="brand-mark">JSH</span>
        <span className="brand-text">Portfolio</span>
      </a>
      <nav aria-label="Navigasi utama">
        {links.map(([id, label]) => (
          <a href={`#${id}`} key={id}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="./CV-Jafar-Shodiq-Hibatullah.docx">
        Unduh CV <span aria-hidden="true">↘</span>
      </a>
    </header>
  );
}
