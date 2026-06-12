import Link from 'next/link';
import type { ReactNode } from 'react';
import { Brandmark } from './Brandmark';
import { Divider } from './Divider';

export function SiteHeader(): JSX.Element {
  return (
    <>
      {/* Slim gothic announcement / branding strip */}
      <div className="border-b border-ink-line bg-ink-panel">
        <div className="mx-auto flex max-w-content items-center justify-between px-4 py-2">
          <Brandmark variant="strip" />
          <span className="hidden text-xs tracking-wide text-ink-muted sm:inline">
            <span className="text-ink-blood">†</span> Colorado tattoo directory ·
            demo
          </span>
        </div>
      </div>

      {/* Primary nav */}
      <header className="border-b border-ink-line bg-ink-bg">
        <nav
          className="mx-auto flex max-w-content items-center justify-between px-4 py-5"
          aria-label="Primary"
        >
          <Link
            href="/"
            className="display text-3xl leading-none tracking-wide sm:text-4xl"
          >
            <span className="text-ink-text">Inked</span>{' '}
            <span className="text-accent">Colorado</span>
          </Link>
          <ul className="flex items-center gap-6 text-sm">
            <li>
              <Link
                href="/artists"
                className="text-ink-muted transition-colors hover:text-ink-text"
              >
                Artists
              </Link>
            </li>
            <li>
              <Link
                href="/styles"
                className="text-ink-muted transition-colors hover:text-ink-text"
              >
                Styles
              </Link>
            </li>
            <li>
              <Link
                href="/cities"
                className="text-ink-muted transition-colors hover:text-ink-text"
              >
                Cities
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter(): JSX.Element {
  return (
    <footer className="mt-16 border-t border-ink-line bg-ink-panel">
      {/* Thin oxblood accent line across the top of the footer */}
      <div className="h-px w-full bg-ink-oxblood" />
      <div className="mx-auto flex max-w-content flex-col gap-5 px-4 py-10">
        <Divider />
        <div className="flex flex-col gap-3 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <Brandmark variant="footer" />
          <p className="max-w-md text-xs leading-relaxed">
            Demo directory — shop locations are real; artists are fictional
            sample data.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-content flex-1 px-4 py-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
