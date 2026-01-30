
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { logToolUsage } from "@/lib/firebase";

const FEATURED_TOOL_TITLES = [
  "Code Converter",
  "Bug Fixer",
  "Resume Skill Matcher",
  "Interview Prep",
  "Slide Summarizer",
  "Regex Generator",
];

const featuredTools = TOOLS.filter(tool => FEATURED_TOOL_TITLES.includes(tool.title));

export function SiteHeader() {
  const pathname = usePathname();
  const handleToolClick = (toolTitle: string) => {
    logToolUsage(toolTitle, 'sidebar');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/30 backdrop-blur-lg lg:hidden">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
            <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs bg-black/30 backdrop-blur-lg">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation Menu</SheetTitle>
                  <SheetDescription>A list of featured tools and links to navigate the site.</SheetDescription>
                </SheetHeader>
                <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b pb-4">
                    <Link href="/">
                    <Logo />
                    </Link>
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <span className="sr-only">Close</span>
                      </Button>
                    </SheetClose>
                </div>
                <nav className="flex-1 overflow-y-auto pt-4">
                    <ul className="flex flex-col gap-2">
                    {featuredTools.map((tool) => (
                        <li key={tool.title}>
                        <SheetClose asChild>
                            <Link href={tool.href} onClick={() => handleToolClick(tool.title)}>
                            <Button variant={pathname === tool.href ? "sidebarActive" : "sidebar"} className="w-full justify-start">
                                <tool.Icon className="mr-2 h-5 w-5" aria-hidden="true" />
                                {tool.title}
                            </Button>
                            </Link>
                        </SheetClose>
                        </li>
                    ))}
                    </ul>
                </nav>
                </div>
            </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
