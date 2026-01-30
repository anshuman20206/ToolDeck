"use client";

import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { Tool } from "@/lib/tools";
import { logToolUsage } from "@/lib/firebase";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ToolCardProps = Tool & {
  referrer: 'home' | 'sidebar';
  layout?: 'default' | 'centeredHeader';
};

export function ToolCard({ title, description, href, Icon, referrer, layout = 'default' }: ToolCardProps) {
  const handleClick = () => {
    logToolUsage(title, referrer);
  };

  return (
    <Link href={href} className="group block h-full" onClick={handleClick}>
      <Card className="h-full border-border/60 bg-card transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-primary hover:shadow-2xl hover:shadow-primary/80">
        <CardHeader className={cn(
          "relative",
          layout === 'centeredHeader' && "items-center text-center"
        )}>
          <div className="mb-4">
            <Icon className="h-8 w-8 text-primary transition-colors" />
          </div>
          <CardTitle className="font-headline text-lg font-bold text-foreground">{title}</CardTitle>
          <CardDescription className="text-muted-foreground/80 transition-opacity group-hover:text-muted-foreground">{description}</CardDescription>
          {layout === 'default' && <ArrowRight className="absolute right-4 top-4 h-6 w-6 text-muted-foreground/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />}
        </CardHeader>
      </Card>
    </Link>
  );
}
