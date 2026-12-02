import Image from "next/image";

interface PolaroidFrameProps {
  src: string;
  alt: string;
  caption?: string;
  rotate?: string;
  className?: string;
  priority?: boolean;
}

export function PolaroidFrame({
  src,
  alt,
  caption,
  rotate = "-rotate-2",
  className = "",
  priority = false,
}: PolaroidFrameProps) {
  return (
    <figure
      className={`tilt-card relative inline-block rounded-sm border border-[var(--border-strong)]/15 bg-white p-2.5 pb-6 shadow-[var(--shadow-polaroid)] transition-transform duration-300 hover:rotate-0 ${rotate} ${className}`}
    >
      {/* Translucent masking tape */}
      <span
        aria-hidden="true"
        className="tape-strip pointer-events-none absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-1 rounded-[2px]"
      />
      <div className="relative aspect-square w-full overflow-hidden rounded-[2px] border border-black/10 bg-[var(--bg-paper-warm)]">
        <Image
          src={src}
          alt={alt}
          width={400}
          height={400}
          priority={priority}
          className="h-full w-full object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-center font-hand text-lg leading-none text-[var(--ink-secondary)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
