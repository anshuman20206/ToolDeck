'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, Layers } from 'lucide-react';
import { recommendTechStack } from '@/ai/flows/tech-stack-recommender';
import type { RecommendTechStackOutput } from '@/ai/flows/tech-stack-recommender';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export default function TechStackRecommenderPage() {
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<RecommendTechStackOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleRecommend = async () => {
    if (!description.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please describe your project idea.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const response = await recommendTechStack({ description });
      setResult(response);
    } catch (error) {
      console.error('Recommendation failed:', error);
      toast({
        title: 'Recommendation Failed',
        description: 'An error occurred while generating the stack. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStackItem = (title: string, item: { name: string; reason: string }) => (
    <div key={title}>
      <p className="font-semibold text-card-foreground">{title}</p>
      <p className="font-bold text-primary">{item.name}</p>
      <p className="text-sm text-muted-foreground">{item.reason}</p>
    </div>
  );
  

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          AI Tech Stack Recommender
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Describe your project, and get a tailored, modern tech stack recommendation in seconds.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Describe Your Project</CardTitle>
          <CardDescription>What are you building? Keep it concise for the best results.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="project-description">Project Description</Label>
            <Textarea
              id="project-description"
              placeholder="e.g., A social media app for pet owners to share photos and schedule playdates."
              className="min-h-[100px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={handleRecommend} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Recommend Stack
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Building your stack...</span>
        </div>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" />
              Recommended Tech Stack
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {renderStackItem("Frontend", result.frontend)}
                {renderStackItem("Backend", result.backend)}
                {renderStackItem("Database", result.database)}
                {renderStackItem("Authentication", result.auth)}
                {renderStackItem("Hosting", result.hosting)}
            </div>
            {result.bonusTools && result.bonusTools.length > 0 && (
                <>
                <Separator className="my-6" />
                <div>
                    <p className="font-semibold text-card-foreground">Bonus Tools & Libraries</p>
                    <div className="mt-2 space-y-3">
                    {result.bonusTools.map(tool => (
                        <div key={tool.name}>
                            <p className="font-bold text-primary">{tool.name}</p>
                            <p className="text-sm text-muted-foreground">{tool.reason}</p>
                        </div>
                    ))}
                    </div>
                </div>
                </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
