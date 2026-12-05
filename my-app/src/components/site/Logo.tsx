import { Link } from "./Link";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" aria-label="JUSTFARUQINNIT home" className="inline-flex flex-col items-center leading-none">
      <span className={`text-2xl font-black italic tracking-tighter ${inverted ? "text-ink-foreground" : "text-ink"}`}>JFI</span>
      <span className={`text-[8px] font-semibold tracking-[0.25em] ${inverted ? "text-ink-foreground" : "text-ink"}`}>JUSTFARUQINNIT</span>
      <span className="mt-0.5 h-0.5 w-10 rounded-full bg-brand" />
    </Link>
  );
}
