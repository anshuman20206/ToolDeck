"use client";

import { ToolCard } from "@/components/tool-card";
import { TOOLS, TOOL_CATEGORIES_DATA, DIY_TOOL_CREATOR, COMMUNITY_WALL_TOOL } from "@/lib/tools";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      <header className="space-y-2 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
          Explore Your Tech Tools
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl mx-auto">
          A zero-login interactive toolkit for CS and tech students, organized by category.
        </p>
      </header>

      <section className="space-y-6 text-center">
        <h2 className="text-3xl font-bold font-headline tracking-tight text-primary">Start Here</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Jump right into our most popular features. Create your own tool or share your thoughts with the community.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-4">
          <ToolCard {...DIY_TOOL_CREATOR} referrer="home" layout="centeredHeader" />
          <ToolCard {...COMMUNITY_WALL_TOOL} referrer="home" layout="centeredHeader" />
        </div>
      </section>

      <Separator className="my-4 bg-border/20" />

      <div className="space-y-16">
        {TOOL_CATEGORIES_DATA.map((category, index) => {
          const categoryTools = TOOLS.filter(
            (tool) => tool.category === category.name
          );
          if (categoryTools.length === 0) return null;
          return (
            <section key={category.id} className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold font-headline tracking-tight">
                  {category.name}
                </h2>
                <p className="text-muted-foreground max-w-3xl">
                  {category.description}
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.href} {...tool} referrer="home" />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
