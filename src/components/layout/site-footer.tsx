import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container flex h-16 items-center justify-between">
        <Logo />
        <p className="text-sm text-foreground/80">
          © {new Date().getFullYear()} TechDeck. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
