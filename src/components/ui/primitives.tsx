import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export function Card({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`min-w-0 rounded-2xl border border-[#262A1E] bg-[#141610] p-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-sm font-semibold tracking-wide text-[#F4F5F0] uppercase">
        {children}
      </h2>
      {action}
    </div>
  );
}

export function PrimaryButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#B8FF00] px-5 py-2 text-sm font-bold text-[#0A0B08] transition-colors hover:bg-[#c8ff33] active:bg-[#a6e600] disabled:opacity-45 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#2B3022] bg-[#1C1F16] px-4 py-2 text-sm font-medium text-[#F4F5F0] transition-colors hover:border-[#B8FF00]/50 hover:text-[#B8FF00] active:bg-[#25291d] disabled:opacity-45 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function PositionBadge({
  position,
  active = false,
}: {
  position: string;
  active?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wider uppercase ${
        active
          ? "bg-[#B8FF00] text-[#0A0B08]"
          : "border border-[#2B3022] bg-[#1C1F16] text-[#F4F5F0]"
      }`}
    >
      {position}
    </span>
  );
}

export function ScoreRing({
  score,
  size = "md",
}: {
  score: number;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-9 w-9 text-xs" : "h-12 w-12 text-base";
  const tone =
    score >= 70
      ? "border-[#B8FF00] text-[#B8FF00]"
      : score >= 50
        ? "border-[#EAB308] text-[#EAB308]"
        : "border-[#EF4444] text-[#EF4444]";

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full border-2 bg-[#0A0B08] font-display font-bold ${dim} ${tone}`}
    >
      {Math.round(score)}
    </div>
  );
}
