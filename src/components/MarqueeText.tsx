"use client";

interface MarqueeTextProps {
  text: string;
  separator?: string;
  className?: string;
}

export default function MarqueeText({
  text,
  separator = " — ",
  className = "",
}: MarqueeTextProps) {
  const repeated = Array(6).fill(text).join(separator);
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="animate-marquee inline-block">
        <span>{repeated}{separator}</span>
        <span>{repeated}{separator}</span>
      </div>
    </div>
  );
}
