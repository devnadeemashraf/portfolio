'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Close, Menu } from './Icons';
import { Glance, type GlanceData } from './Glance';

type Nav = { href: string; label: string }[];

export function Header({
  name,
  nav,
  glance,
  glanceLabel,
  menuLabel,
  book,
}: {
  name: string;
  nav: Nav;
  glance: GlanceData;
  glanceLabel: string;
  menuLabel: string;
  book: { url: string; label: string; title?: string };
}) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const glanceRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => {
    menuRef.current?.close();
  }, [path]);

  const current = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

  return (
    <>
      <header className="site-header" data-scrolled={scrolled || undefined}>
        <div className="wrap header-row">
          <Link href="/" className="wordmark" aria-label={`${name}, home`}>
            {name}
          </Link>
          <nav aria-label="Primary" className="nav-desktop">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={current(n.href) ? 'page' : undefined}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <button type="button" className="btn btn-quiet glance-trigger" onClick={() => glanceRef.current?.showModal()} data-track="glance_open">
              {glanceLabel}
            </button>
            <a className="btn btn-sun hide-sm" href={book.url} target="_blank" rel="noopener noreferrer" data-track="book_click" data-label={book.title}>
              {book.label}
            </a>
            <button type="button" className="btn btn-quiet menu-trigger" aria-label={menuLabel} onClick={() => menuRef.current?.showModal()}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menuRef} className="sheet sheet-menu" aria-label="Menu">
        <div className="sheet-head">
          <span className="wordmark">{name}</span>
          <form method="dialog">
            <button className="btn btn-quiet" aria-label="Close menu"><Close size={20} /></button>
          </form>
        </div>
        <nav aria-label="Mobile">
          <ul className="menu-list">
            {nav.map((n, i) => (
              <li key={n.href} style={{ ['--i' as string]: i }}>
                <Link href={n.href} aria-current={current(n.href) ? 'page' : undefined} onClick={() => menuRef.current?.close()}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-sun btn-wide" href={book.url} target="_blank" rel="noopener noreferrer" data-track="book_click" data-label={book.title}>
          {book.label}
        </a>
      </dialog>

      <Glance ref={glanceRef} data={glance} />
    </>
  );
}
