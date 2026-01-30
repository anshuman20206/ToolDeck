'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { explainCode } from '@/ai/flows/code-analysis';
import type { ExplainCodeOutput } from '@/ai/flows/code-analysis';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function CodeExplainerPage() {
  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState<ExplainCodeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleExplain = async () => {
    if (!code.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please enter some code to explain.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setExplanation(null);
    try {
      const result = await explainCode({ code });
      setExplanation(result);
    } catch (error) {
      console.error('Explanation failed:', error);
      toast({
        title: 'Explanation Failed',
        description: 'An error occurred while explaining the code. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          AI Code Explainer
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Paste any code snippet and get a clear, structured explanation of what it does, how it works, and why.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Enter Your Code</CardTitle>
          <CardDescription>Provide the code snippet you want to understand.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code-input">Code Snippet</Label>
            <Textarea
              id="code-input"
              placeholder="Paste your code here..."
              className="min-h-[200px] font-code text-sm"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={handleExplain} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Explain Code
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Generating explanation...</span>
        </div>
      )}

      {explanation && (
        <div className="space-y-6">
          <Alert>
            <Sparkles className="h-4 w-4" />
            <AlertTitle>One-Sentence Summary</AlertTitle>
            <AlertDescription>{explanation.summary}</AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle>Purpose of the Code</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{explanation.purpose}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Step-by-Step Explanation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{explanation.stepByStep}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
