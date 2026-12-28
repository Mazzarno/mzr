interface BlurTextProps {
  text: string;
  /** Décalage entre deux morceaux, en millisecondes. */
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
}

// Le texte est entier dans la page servie. Son apparition est en CSS
// (blur-segment, globals.css) : elle n'attend pas le JavaScript.
export default function BlurText({
  text,
  delay = 200,
  className = "",
  animateBy = "words",
}: BlurTextProps) {
  const segments =
    animateBy === "words"
      ? text.split(" ").map((word, i, words) => (i < words.length - 1 ? `${word}\u00A0` : word))
      : text.split("").map((letter) => (letter === " " ? "\u00A0" : letter));

  return (
    <span className={`blur-text ${className} flex flex-wrap`}>
      {segments.map((segment, index) => (
        <span
          // Un autre texte, après un changement de langue, rejoue l'apparition.
          key={`${text}-${index}`}
          className="blur-segment bg-gradient-to-t from-base-content/60 via-base-content/80 to-base-content/100 inline-block text-transparent bg-clip-text"
          style={{ animationDelay: `${index * delay}ms` }}
        >
          {segment}
        </span>
      ))}
    </span>
  );
}
