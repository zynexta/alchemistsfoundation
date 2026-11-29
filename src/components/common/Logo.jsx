export function Logo({ className = 'h-10 w-10', showText = true, lightText = false }) {
  return (
    <div className="inline-flex items-center gap-2 sm:gap-3">
      <img
        src="/logo.webp"
        alt="Academy of Alchemists Foundation Logo"
        className={`${className} w-auto shrink-0 rounded-md bg-black object-contain ring-1 ring-gold/40`}
      />
      {showText && (
        <div className="leading-tight">
          <span
            className={`block truncate font-serif text-sm font-semibold tracking-wide sm:text-base lg:text-[15px] xl:text-lg ${
              lightText ? 'text-white' : 'text-forest'
            }`}
          >
            Academy of Alchemists
          </span>
          <span
            className={`block text-[9px] font-medium uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.2em] ${
              lightText ? 'text-gold' : 'text-leaf'
            }`}
          >
            Foundation
          </span>
        </div>
      )}
    </div>
  );
}

