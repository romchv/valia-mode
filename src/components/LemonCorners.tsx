import Image from "next/image";
import lemonTop from "@/assets/lemon-top-right.jpg";
import lemonBottom from "@/assets/lemon-bottom-left.jpg";

/** The two watercolour lemons tucked into the corners of a card. */
export function LemonCorners({
  topClass = "w-[clamp(84px,24vw,150px)]",
  bottomClass = "w-[clamp(80px,22vw,140px)]",
}: {
  topClass?: string;
  bottomClass?: string;
}) {
  return (
    <>
      <Image
        src={lemonTop}
        alt=""
        aria-hidden
        sizes="170px"
        className={`pointer-events-none absolute top-0 right-0 h-auto ${topClass}`}
      />
      <Image
        src={lemonBottom}
        alt=""
        aria-hidden
        sizes="170px"
        className={`pointer-events-none absolute bottom-0 left-0 h-auto ${bottomClass}`}
      />
    </>
  );
}
