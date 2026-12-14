type Props = { eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center"; light?: boolean; as?: "h1" | "h2"; className?: string };

export default function SectionHeading({ eyebrow, title, intro, align = "left", light, as: H = "h2", className = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <H className={`mt-4 text-display-lg ${light ? "!text-ivory" : ""}`}>{title}</H>
      {intro && <div className={`mt-5 text-lg leading-relaxed ${light ? "text-ivory/75" : "text-charcoal-600"}`}>{intro}</div>}
    </div>
  );
}
