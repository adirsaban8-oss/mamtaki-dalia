'use client';

/** First stop for keyboard users: jumps past the menu to the page's main content. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      onClick={(e) => {
        const main = document.querySelector('main');
        if (!main) return;
        e.preventDefault();
        main.setAttribute('tabindex', '-1');
        main.focus();
        main.scrollIntoView();
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[200] focus:px-5 focus:py-3 focus:rounded-[2px] focus:bg-gold focus:text-[#1a120b] focus:font-bold"
    >
      {label}
    </a>
  );
}
