import Link from "next/link";
import { Sparkles } from "lucide-react";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border/60 bg-secondary/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Sparkles className="size-4" />
          <span>
            Claude Expert, une formation indépendante proposée par{" "}
            <span className="font-medium text-foreground">WeHighTech</span>, non affiliée à
            Anthropic.
          </span>
        </div>
        <nav className="flex gap-2 text-sm text-muted-foreground">
          <Link href="/apprendre" className="inline-flex min-h-11 items-center px-2 hover:text-foreground">
            Apprendre
          </Link>
          <Link href="/quiz" className="inline-flex min-h-11 items-center px-2 hover:text-foreground">
            Quiz
          </Link>
        </nav>
      </div>
      <div className="border-t border-border/60 px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
        © {year} WeHighTech,{" "}
        <a href="https://riadh-mnasri.pro" className="inline-flex min-h-11 items-center hover:text-foreground hover:underline">
          Riadh MNASRI
        </a>
        . Tous droits réservés.
      </div>
    </footer>
  );
}
