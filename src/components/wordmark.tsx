import Image from "next/image";
import Link from "next/link";

export function Wordmark({ preload = false }: { preload?: boolean }) {
  return (
    <Link className="wordmark" href="/" aria-label="Xpectra home">
      <span aria-hidden="true">
        <Image src="/xpectra-mark.svg" width={54} height={54} alt="" preload={preload} fetchPriority={preload ? "high" : undefined} />
      </span>
      xpectra
    </Link>
  );
}
