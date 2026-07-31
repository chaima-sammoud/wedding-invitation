export function MusicToggle({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={muted ? "Activer la musique" : "Couper la musique"}
      className="fixed top-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-card/80 text-gold-deep shadow-elegant backdrop-blur-md transition-colors hover:bg-card"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 9v6h4l5 4V5L8 9H4z" strokeLinejoin="round" />
        {muted ? (
          <path d="M17 9l4 6M21 9l-4 6" strokeLinecap="round" />
        ) : (
          <>
            <path d="M16.5 8.5a5 5 0 010 7" strokeLinecap="round" />
            <path d="M19 6a8.5 8.5 0 010 12" strokeLinecap="round" />
          </>
        )}
      </svg>
    </button>
  );
}
