import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-1">
      <Image
        src="/images/logo.png"
        alt=""
        width={80}
        height={38}
        priority
        className="h-9 w-auto drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
      />
      <span className="font-heading text-4xl font-bold text-cream [text-shadow:0_4px_4px_rgba(0,0,0,0.25)]">
        YITRA
      </span>
    </div>
  );
}
