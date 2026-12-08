import Image from "next/image";
import { cn } from "@/lib/utils";

interface SmartGaliLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  iconOnly?: boolean;
  tagline?: string;
  className?: string;
}

export function SmartGaliLogo({
  variant = "light",
  iconOnly = false,
  className,
}: SmartGaliLogoProps) {
  const isDarkSurface = variant === "dark";

  if (iconOnly) {
    return (
      <span className={cn("inline-flex items-center select-none", className)}>
        <Image
          src="/images/logo-mark.png"
          alt="SmartGali logo"
          width={60}
          height={60}
          priority
          className="h-[60px] w-[60px] object-contain"
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={
          isDarkSurface
            ? "/images/logo-dark-surface.png"
            : "/images/logo-transparent.png"
        }
        alt="SmartGali — India's Neighborhood Network"
        width={280}
        height={240}
        priority
        className="h-[88px] sm:h-[104px] w-auto object-contain"
      />
    </span>
  );
}
