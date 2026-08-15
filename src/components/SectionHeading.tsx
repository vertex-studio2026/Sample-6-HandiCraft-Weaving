import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={`max-w-2xl ${centered ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      {eyebrow && (
        <p
          className={`eyebrow mb-5 text-[11px] uppercase tracking-[0.32em] ${
            dark ? "text-sand" : "text-terra"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-4xl leading-[1.08] font-light sm:text-5xl ${
          dark ? "text-ivory" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 text-[15px] leading-relaxed sm:text-base ${
            dark ? "text-sand/90" : "text-cocoa/80"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
