import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  checkoutUrl: string;
}

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#inside', label: 'Inside' },
  { href: '#preview', label: 'Try Preview' },
];

export function Header({ checkoutUrl }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD3] bg-[#F8F7F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-6 md:px-10">
        <a
          href="#overview"
          className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-[#1C1B18]"
        >
          Wedding Planner
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium text-[#5C574F] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#1C1B18] hover:underline hover:underline-offset-8"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap rounded-sm bg-[#2F483B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#24382E] md:inline-flex"
          >
            Get on Gumroad
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2DDD3] text-[#1C1B18] transition-colors hover:bg-[#F1EFE9] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E2DDD3] bg-[#F8F7F4] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#E2DDD3]/60 text-sm font-medium text-[#1C1B18] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-sm bg-[#2F483B] px-5 py-2.5 text-sm font-medium text-white"
            >
              Get on Gumroad
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
