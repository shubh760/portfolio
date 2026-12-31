import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { shortcutLabel } from '../utils/shortcut';
import { useModal } from '../utils/useModal';

interface NavbarProps {
  onOpenPalette: () => void;
}

export default function Navbar({ onOpenPalette }: NavbarProps) {
  const [current, setCurrent] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const { ref: menuRef, onPointerDown, onPointerUp } = useModal(menuOpen);

  // Track intersecting sections and highlight the topmost visible one in page order,
  // so Specs cleanly takes over from Work even while #capabilities overlaps #work's curtain.
  useEffect(() => {
    const order = ['doctrine', 'work', 'capabilities', 'record', 'contact'];
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const active = [...order].reverse().find((id) => visible.has(id)) ?? '';
        setCurrent(active);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const { id } of navLinks) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="shell site-header-row">
        <a className="wordmark" href="#top">
          SHUBHAM DUTTA
          <span className="signal-dot" aria-hidden="true" />
        </a>

        <nav className="site-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={current === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header-tools">
          <button
            type="button"
            className="key-pill"
            onClick={onOpenPalette}
            aria-label="Open command palette"
          >
            {shortcutLabel}
          </button>
          <button
            type="button"
            className="icon-button menu-trigger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        className="menu-dialog"
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-label="Menu"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClose={() => setMenuOpen(false)}
      >
        <div className="menu-top">
          <span className="wordmark">SHUBHAM DUTTA</span>
          <button
            type="button"
            className="icon-button"
            onClick={() => menuRef.current?.close()}
            aria-label="Close menu"
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <nav className="menu-links" aria-label="Menu">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={() => menuRef.current?.close()}>
              {link.label}
            </a>
          ))}
        </nav>
        <p className="menu-contact">
          <a className="text-link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
      </dialog>
    </header>
  );
}
