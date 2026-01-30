
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ROADMAPS, Roadmap, RoadmapStage } from '@/lib/roadmaps';
import { Button } from '@/components/ui/button';
import { CheckCircle, ExternalLink, Lightbulb, Construction } from 'lucide-react';
import { logToolUsage } from '@/lib/firebase';
import { Badge } from '@/components/ui/badge';

export default function TechRoadmapPage() {
  const [selectedRoadmap, setSelectedRoadmap] = useState<Roadmap | null>(null);
  const [activeRoadmapId, setActiveRoadmapId] = useState<string>('frontend');

  useEffect(() => {
    const initialRoadmap = ROADMAPS.find(r => r.id === activeRoadmapId);
    if (initialRoadmap) {
      setSelectedRoadmap(initialRoadmap);
      logToolUsage(`roadmap_view:${initialRoadmap.id}`, 'home');
    }
  }, [activeRoadmapId]);

  const handleSelectRoadmap = (id: string) => {
    setActiveRoadmapId(id);
  };

  const renderStageContent = (stage: RoadmapStage) => (
    <div className="space-y-4">
      <p className="text-muted-foreground">{stage.description}</p>
      
      {stage.skills && (
        <div className="space-y-2">
          <h4 className="font-semibold text-foreground">Key Skills & Concepts</h4>
          <div className="flex flex-wrap gap-2">
            {stage.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
          </div>
        </div>
      )}

      {stage.resources && (
        <div className="space-y-2">
          <h4 className="font-semibold text-foreground">Recommended Resources</h4>
          <ul className="list-disc list-inside space-y-1">
            {stage.resources.map(res => (
              <li key={res.name}>
                <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                  {res.name} <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {stage.aiTip && (
        <div className="flex items-start gap-3 rounded-lg border border-accent/20 bg-accent/10 p-3">
          <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-accent">AI Pro Tip</h4>
            <p className="text-sm text-accent/80">{stage.aiTip}</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
       <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Tech Career Roadmaps
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Explore step-by-step guides to master a tech career. Select a path to begin your journey.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {ROADMAPS.map(roadmap => (
          <Button
            key={roadmap.id}
            variant={activeRoadmapId === roadmap.id ? 'default' : 'outline'}
            onClick={() => handleSelectRoadmap(roadmap.id)}
            className="relative"
          >
            {roadmap.title}
            {roadmap.isComplete && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
            )}
          </Button>
        ))}
      </div>

      {selectedRoadmap ? (
        <Card className="animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary">{selectedRoadmap.title}</CardTitle>
            <CardDescription>{selectedRoadmap.description}</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedRoadmap.isComplete ? (
              <Accordion type="single" collapsible defaultValue={selectedRoadmap.stages[0]?.title}>
                {selectedRoadmap.stages.map((stage) => (
                  <AccordionItem key={stage.title} value={stage.title}>
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500" />
                        {stage.title}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pl-9 border-l-2 border-primary/20 ml-3">
                      {renderStageContent(stage)}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 gap-4">
                <Construction className="h-16 w-16" />
                <h3 className="text-xl font-bold text-foreground">Roadmap Coming Soon!</h3>
                <p>This career path is next on our list to build out. Check back soon for a detailed, step-by-step guide.</p>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <p>Select a roadmap to view its details.</p>
      )}
    </div>
  );
}
