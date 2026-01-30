'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, Copy, GitCommit } from 'lucide-react';
import { generateCommitMessage } from '@/ai/flows/commit-message-generator';
import type { GenerateCommitMessageOutput } from '@/ai/flows/commit-message-generator';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CommitMessageGeneratorPage() {
  const [description, setDescription] = useState('');
  const [diff, setDiff] = useState('');
  const [style, setStyle] = useState<"Conventional Commits" | "Descriptive Natural Language">("Conventional Commits");
  const [result, setResult] = useState<GenerateCommitMessageOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!description.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please describe what you did.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const response = await generateCommitMessage({ description, diff, style });
      setResult(response);
    } catch (error) {
      console.error('Generation failed:', error);
      toast({
        title: 'Generation Failed',
        description: 'An error occurred while generating the commit message.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Message copied to clipboard.",
    });
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          AI Commit Message Generator
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Describe your changes, provide a diff, and get a conventional commit message in seconds.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Describe Your Changes</CardTitle>
          <CardDescription>Provide details about your recent code changes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="change-description">Change Description (Required)</Label>
                <Input
                    id="change-description"
                    placeholder="e.g., Fixed the login button bug on the main page"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="commit-style">Commit Style</Label>
                <Select value={style} onValueChange={(v) => setStyle(v as any)}>
                    <SelectTrigger id="commit-style" className="w-full sm:w-[280px]">
                        <SelectValue placeholder="Select Style" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Conventional Commits">Conventional Commits (e.g. fix:)</SelectItem>
                        <SelectItem value="Descriptive Natural Language">Descriptive Natural Language</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          <div className="space-y-2">
            <Label htmlFor="code-diff">Git Diff or Code Snippet (Optional)</Label>
            <Textarea
              id="code-diff"
              placeholder={`diff --git a/file.js b/file.js
index 123456..7890ab 100644
--- a/file.js
+++ b/file.js
@@ -1,4 +1,4 @@
 function hello() {
-  console.log("Hello World");
+  console.log("Hello, Universe!");
 }`}
              className="min-h-[200px] font-code text-sm"
              value={diff}
              onChange={(e) => setDiff(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={handleGenerate} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Message
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Generating commit message...</span>
        </div>
      )}

      {result && (
        <div className="space-y-6 transition-all duration-500 animate-in fade-in-50">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <GitCommit className="h-5 w-5" />
                    Generated Commit Message
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(result.commitMessage)}>
                    <Copy className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="bg-muted p-4 rounded-md font-code whitespace-pre-wrap">{result.commitMessage}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
