'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, Copy } from 'lucide-react';
import { optimizePrompt } from '@/ai/flows/prompt-optimizer';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

export default function PromptOptimizerPage() {
  const [prompt, setPrompt] = useState('');
  const [optimizedPrompt, setOptimizedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleOptimize = async () => {
    if (!prompt.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please enter a prompt to optimize.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setOptimizedPrompt('');
    try {
      const result = await optimizePrompt({ prompt });
      setOptimizedPrompt(result.optimizedPrompt);
    } catch (error) {
      console.error('Optimization failed:', error);
      toast({
        title: 'Optimization Failed',
        description: 'An error occurred while optimizing the prompt. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(optimizedPrompt);
    toast({
        title: "Copied!",
        description: "Optimized prompt copied to clipboard.",
    });
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          AI Prompt Optimizer
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Improve your AI prompts. Write a basic prompt and let our expert AI rewrite it for clarity, context, and better results.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Original Prompt</CardTitle>
          </CardHeader>
          <CardContent>
            <Label htmlFor="original-prompt" className="sr-only">Original Prompt</Label>
            <Textarea
              id="original-prompt"
              placeholder="e.g., Explain React"
              className="min-h-[200px]"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </CardContent>
        </Card>

        <Card className="relative">
          <CardHeader>
            <CardTitle>Optimized Prompt</CardTitle>
          </CardHeader>
          <CardContent>
            {optimizedPrompt && (
                <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8" onClick={handleCopy}>
                    <Copy className="h-4 w-4" />
                </Button>
            )}
            <Label htmlFor="optimized-prompt" className="sr-only">Optimized Prompt</Label>
            <Textarea
              id="optimized-prompt"
              placeholder="Optimized prompt will appear here..."
              className="min-h-[200px] bg-muted/50"
              value={optimizedPrompt}
              readOnly
            />
          </CardContent>
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-md">
                <div className="text-center space-y-2">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                    <p className="text-muted-foreground">Optimizing...</p>
                </div>
            </div>
        )}
        </Card>
      </div>

      <div className="flex justify-center">
        <Button size="lg" onClick={handleOptimize} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Optimize Prompt
        </Button>
      </div>
    </div>
  );
}
