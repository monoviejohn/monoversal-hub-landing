"use client";

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}

export function PrimaryButton({
  children,
  onClick,
  href,
  disabled,
  className = "",
  type = "button",
}: PrimaryButtonProps) {
  const base =
    "btn-primary inline-flex w-full items-center justify-center rounded-btn bg-orange px-6 py-4 text-[17px] font-semibold text-cream transition-transform disabled:opacity-40 disabled:cursor-not-allowed";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${className}`}
    >
      {children}
    </button>
  );
}
