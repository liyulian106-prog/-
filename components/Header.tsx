"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "scrolled" : undefined}>
      <nav className="container" aria-label="主导航">
        <a className="brand" href="#top"><span className="brand-mark">C_</span> CODEX 101</a>
        <div className="nav-links">
          <a href="#what">它是什么</a><a href="#can">能做什么</a><a href="#prompt">怎么提问</a><a href="#boundary">边界</a>
          <a className="nav-cta" href="#start">开始学习 ↗</a>
        </div>
      </nav>
    </header>
  );
}
