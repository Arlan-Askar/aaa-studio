"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="wrap nav">
        <a className="brand" href="#">
          <span className="sq" />
          AAA Studio
        </a>
        <nav className="nav-links" aria-label="Навигация">
          <a href="#services">Услуги</a>
          <a href="#cases">Кейсы</a>
          <a href="#process">Как работаю</a>
          <a href="#faq">Вопросы</a>
        </nav>
        <div className="nav-cta">
          <a className="btn btn-v" href="https://t.me/Trust_Scan_AAA" target="_blank" rel="noopener">
            Обсудить проект
          </a>
          <button className="burger" aria-label="Меню" onClick={scrollToServices}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
