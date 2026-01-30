"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { TOOLS } from "@/lib/tools";
import { Button } from "../ui/button";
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


export function DesktopSidebar() {
  const pathname = usePathname();

  const handleToolClick = (toolTitle: string) => {
    logToolUsage(toolTitle, 'sidebar');
  };

  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col border-r border-white/10 bg-black/30 backdrop-blur-lg">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-1">
            {featuredTools.map((tool) => (
              <li key={tool.title}>
                <Link href={tool.href} onClick={() => handleToolClick(tool.title)}>
                  <Button
                    variant={pathname === tool.href ? "sidebarActive" : "sidebar"}
                    className="w-full justify-start rounded-lg"
                  >
                    <tool.Icon
                      className="mr-3 h-5 w-5"
                      aria-hidden="true"
                    />
                    {tool.title}
                  </Button>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
