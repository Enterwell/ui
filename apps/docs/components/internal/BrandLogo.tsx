import Image from "next/image";
import { brandPath } from "../../lib/site";

export function BrandLogo() {
  return (
    <span className="brand-logo">
      <Image
        src={`${brandPath}/ew-logo-horizontal-color-positive-256.svg`}
        width={256}
        height={76}
        unoptimized
        loading="eager"
        className="logo-positive"
        alt="Enterwell"
      />
      <Image
        src={`${brandPath}/ew-logo-horizontal-color-negative-256.svg`}
        width={256}
        height={76}
        unoptimized
        loading="eager"
        className="logo-negative"
        alt="Enterwell"
      />
    </span>
  );
}
