interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  logoSrc?: string;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  logoSrc,
}: BrandLogoProps) {
  const dimensions =
    size === "sm" ? "h-10 w-10" : size === "lg" ? "h-16 w-16" : "h-14 w-14";
  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt="Logo Warung Makan Mba Mery"
        referrerPolicy="no-referrer"
        className={`${dimensions} rounded-xl object-contain shrink-0`}
      />
    );
  }

  const isDarkSurface = variant === "dark";

  return (
    <div
      className={`${dimensions} rounded-xl flex items-center justify-center shrink-0 transition-colors ${
        isDarkSurface
          ? "bg-white text-[#0B4F30] border border-white/20"
          : "bg-[#0B4F30] text-white border border-[#0B4F30]"
      }`}
      aria-hidden="true"
    >
      {/* Logo resmi dapat menggantikan SVG placeholder ini kapan saja */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6"
      >
        <path
          d="M18 6C12.5 8.2 9.5 13.2 10.2 18.8C13.5 18.6 16.5 16.7 18 14C19.5 16.7 22.5 18.6 25.8 18.8C26.5 13.2 23.5 8.2 18 6Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 21.5H29C28.4 26.2 24.4 29.5 18 29.5C11.6 29.5 7.6 26.2 7 21.5Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M18 10.5V19.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
