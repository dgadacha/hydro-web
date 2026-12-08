import Image from "next/image";
import onDark from "@/public/brand/hydro-engine-on-dark.png";
import onLight from "@/public/brand/hydro-engine-on-light.png";

/** The official wordmark: light text on dark, dark text on light. Never redrawn. */
export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <Image src={onLight} alt="Hydro Engine" priority={priority} sizes="320px" className="h-full w-auto dark:hidden" />
      <Image
        src={onDark}
        alt="Hydro Engine"
        priority={priority}
        sizes="320px"
        className="hidden h-full w-auto dark:block"
      />
    </span>
  );
}
