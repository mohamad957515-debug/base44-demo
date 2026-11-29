import Image from "next/image";
import Link from "next/link";
import { cx } from "@/lib/format";

export default function Logo({
  onDark = false,
  withWord = true,
  href = "/",
}: {
  onDark?: boolean;
  withWord?: boolean;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cx("brand", onDark && "brand--tile")}
      aria-label="وبینو — صفحه اصلی"
    >
      <span className="brand__mark-wrap">
        <Image
          src="/brand/webino-mark.png"
          alt=""
          width={523}
          height={395}
          className="brand__mark"
          priority
        />
      </span>
      {withWord ? (
        <span className="brand__word">
          <span className="brand__latin">webino</span>
          <span className="brand__fa">وبینو</span>
        </span>
      ) : null}
    </Link>
  );
}
