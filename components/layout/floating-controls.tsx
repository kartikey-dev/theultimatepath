"use client";

import { useEffect, useState } from "react";

export function FloatingControls() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const syncVisibility = () => {
      const firstFoldThreshold = Math.max(
        Math.round(window.innerHeight * 0.8),
        420,
      );
      setShowTop(window.scrollY > firstFoldThreshold);
    };

    syncVisibility();
    window.addEventListener("scroll", syncVisibility, { passive: true });
    window.addEventListener("resize", syncVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncVisibility);
      window.removeEventListener("resize", syncVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="floating-dock" role="region" aria-label="Quick actions">
      {showTop ? (
        <button
          type="button"
          onClick={scrollToTop}
          className="floating-top"
          aria-label="Move to top"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            aria-hidden="true"
            className="floating-top__icon"
          >
            <path
              d="M12 19V5m0 0-6 6m6-6 6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ) : null}

      <a
        href="https://wa.me/919076977905"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Message Archana Mahajan directly (+91 90769 77905)"
      >
        <svg
          viewBox="0 0 32 32"
          width="24"
          height="24"
          fill="none"
          aria-hidden="true"
          className="floating-whatsapp__icon"
        >
          <path
            d="M16 4C9.373 4 4 9.218 4 15.655c0 2.302.688 4.45 1.874 6.26L4.5 27.5l5.844-1.452A12.14 12.14 0 0 0 16 27.31c6.627 0 12-5.218 12-11.655C28 9.218 22.627 4 16 4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12.35 11.45c-.26-.56-.53-.57-.78-.58h-.66c-.23 0-.6.08-.91.42-.31.34-1.19 1.13-1.19 2.75 0 1.62 1.22 3.19 1.39 3.41.17.22 2.36 3.68 5.83 5.01 2.88 1.11 3.47.89 4.1.83.63-.06 2.02-.8 2.31-1.57.29-.77.29-1.43.2-1.57-.09-.14-.32-.22-.66-.39-.34-.17-2.02-.97-2.34-1.08-.32-.11-.55-.17-.78.17-.23.34-.89 1.08-1.09 1.3-.2.22-.4.25-.74.08-.34-.17-1.44-.51-2.74-1.64-1.01-.88-1.69-1.97-1.89-2.3-.2-.34-.02-.52.15-.68.15-.15.34-.39.51-.59.17-.2.23-.34.34-.56.11-.22.06-.42-.03-.59-.08-.17-.75-1.79-1.05-2.44Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}
