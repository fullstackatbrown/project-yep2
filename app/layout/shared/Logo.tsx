import Image from "next/image";
import Link from "next/link";
import logo from "./yep-logo.png"; // yep-logo.png sits in this same folder

type LogoProps = { size?: "md" | "sm"; className?: string };

export default function Logo({ size = "md", className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="YEP! Young Entrepreneurs Program, home"
      className={`inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yep-navy ${className}`}
    >
      <Image
        src={logo}
        alt=""
        priority={size === "md"}
        className={size === "md" ? "h-12 w-auto md:h-16" : "h-7 w-auto"}
      />
    </Link>
  );
}
