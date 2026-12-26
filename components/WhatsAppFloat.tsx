"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/** The two sales numbers shown on the Contact section. */
const NUMBERS = [
  { label: "+91 98334 60789", wa: "919833460789" },
  { label: "+91 93225 05789", wa: "919322505789" },
];

/** Ready-made enquiry. On a product page it names the wheel the visitor is looking at. */
function enquiry(pathname: string) {
  const heading = pathname.startsWith("/products/") ? document.querySelector("main h1")?.textContent?.trim() : "";
  const wheel = heading ? heading.replace(/\s+/g, " ") : "";
  return [
    "Hello Sharp Abrasives,",
    "",
    wheel ? `I am interested in: ${wheel}.` : "I am interested in FIRETECH cutting and grinding wheels.",
    "Please share the price and availability.",
  ].join("\n");
}

function Glyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26C2.16 6.44 6.6 2 12.05 2a9.82 9.82 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.9 7c-.01 5.45-4.45 9.89-9.89 9.89M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.49-8.41" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const toggle = () => {
    if (!open) setMessage(enquiry(pathname));
    setOpen(!open);
  };

  return (
    <div className="wa" ref={root}>
      {open ? (
        <div className="wa-panel" id="wa-panel" role="dialog" aria-label="Chat with Sharp Abrasives on WhatsApp" data-lenis-prevent>
          <div className="wa-head">
            <Glyph />
            <p>
              <b>Chat with FIRETECH sales</b>
              <span>Sharp Abrasives, Mumbai</span>
            </p>
          </div>
          <div className="wa-body">
            <label htmlFor="wa-message">Your message (you can edit it)</label>
            <textarea id="wa-message" rows={7} value={message} onChange={(event) => setMessage(event.target.value)} />
            <p className="wa-pick">Send to</p>
            {NUMBERS.map((number) => (
              <a
                key={number.wa}
                className="wa-send"
                href={`https://wa.me/${number.wa}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener"
              >
                <Glyph />
                {number.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
      <button
        ref={button}
        type="button"
        className="wa-btn"
        aria-expanded={open}
        aria-controls={open ? "wa-panel" : undefined}
        aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
        onClick={toggle}
      >
        {open ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        ) : (
          <Glyph />
        )}
      </button>
    </div>
  );
}
