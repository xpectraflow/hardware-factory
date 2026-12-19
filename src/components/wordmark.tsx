import Image from "next/image";
import Link from "next/link";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="Xpectra home">
      <span aria-hidden="true">
        <Image src="/xpectra-mark.svg" width={54} height={54} alt="" />
      </span>
      xpectra
    </Link>
  );
}
