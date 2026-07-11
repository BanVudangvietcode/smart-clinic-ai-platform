export function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-canvas-pure)] px-6">
      {/* Left: breadcrumb area */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-[var(--color-text-muted)]">Workspace</span>
        <span className="text-[var(--color-text-muted)]">/</span>
        <span className="font-medium text-[var(--color-text-primary)]">
          Tổng quan
        </span>
      </div>

      {/* Right: user info */}
      <div className="flex items-center gap-3">
        <kbd className="hidden sm:inline-flex">
          <span className="text-[var(--color-text-muted)]">Ctrl</span>
          <span className="text-[var(--color-text-muted)]">+</span>
          <span className="text-[var(--color-text-muted)]">K</span>
        </kbd>
        <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
          <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" className="text-[var(--color-text-secondary)]" aria-hidden="true">
            <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8C55.71,192.33,83.2,176,128,176s72.29,16.33,89.07,44a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
          </svg>
        </div>
      </div>
    </header>
  );
}
