import React from "react";

export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden>
      <path
        d="M8 72 C8 40 18 18 48 10"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M8 56 C22 52 28 36 26 22"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M22 72 C26 58 42 50 58 52"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <circle cx="48" cy="10" r="1.6" fill="currentColor" />
      <circle cx="26" cy="22" r="1.2" fill="currentColor" />
      <circle cx="58" cy="52" r="1.2" fill="currentColor" />
      <path
        d="M14 18 C16 12 24 12 24 18 C24 24 16 24 14 18 Z"
        fill="currentColor"
        opacity="0.55"
      />
      <path
        d="M34 8 C36 2 44 2 44 8 C44 14 36 14 34 8 Z"
        fill="currentColor"
        opacity="0.45"
      />
    </svg>
  );
}

export function DiamondDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <span className="h-px w-10 bg-current opacity-40" />
      <span className="w-1.5 h-1.5 rotate-45 border border-current" />
      <span className="h-px w-10 bg-current opacity-40" />
    </div>
  );
}

export function GoldFiligree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 24" fill="none" className={className} aria-hidden>
      <path
        d="M4 12 H72"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.55"
      />
      <path
        d="M128 12 H196"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.55"
      />
      <path
        d="M88 12 C92 4 108 4 112 12 C108 20 92 20 88 12 Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="100" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}
