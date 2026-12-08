'use client';

import { useEffect, useRef, useState } from 'react';
import { navItems } from '@/app/web/layout/navbar/support';

import './navbar.scss';

export const NavBar = () => {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible) {
          setActive(`#${mostVisible.target.id}`);
        }
      },
      {
        rootMargin: '-40% 0px -60% 0px', // 화면 중간쯤 왔을때 활성화
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    // 터치 기기엔 Esc가 없으니 메뉴 바깥을 누르면 닫힘
    const handlePointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handlePointer);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handlePointer);
    };
  }, [menuOpen]);

  return (
    <nav className="nav_style" ref={navRef}>
      <div className="nav_container">
        <a href="#about" className="nav_logo">
          <span className="nav_logo_mark">KGR</span>
          <span>portfolio board</span>
        </a>

        <div className="nav_items">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav_item ${active.includes(item.href) ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className={`nav_menu_btn ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="nav_mobile_menu">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav_mobile_item ${active.includes(item.href) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
