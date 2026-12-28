// 2 colonnes, puis 3, 5, 7, 9 et 11 selon la largeur.
const COLUMN_CLASSES = [
  "",
  "",
  "hidden sm:block",
  "hidden md:block",
  "hidden md:block",
  "hidden lg:block",
  "hidden lg:block",
  "hidden xl:block",
  "hidden xl:block",
  "hidden 2xl:block",
  "hidden 2xl:block",
];

export default function Grid() {
  return (
    <div className="fixed inset-0 min-h-[100dvh] h-[100dvh] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-9 2xl:grid-cols-11 pointer-events-none z-10">
      {COLUMN_CLASSES.map((visibility, index) => (
        <div
          key={index}
          className={`grid-column h-full ${visibility} ${index > 0 ? "-ml-0.5 border-l-2 border-dashed border-base-content/35" : ""}`}
          style={{ animationDelay: `${0.2 + index * 0.05}s` }}
        />
      ))}
    </div>
  );
}
