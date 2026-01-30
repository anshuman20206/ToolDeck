'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Bug, Wrench, Copy } from 'lucide-react';
import { fixBugs } from '@/ai/flows/code-analysis';
import type { FixBugsOutput } from '@/ai/flows/code-analysis';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const LANGUAGES = ["JavaScript", "Python", "Java", "C++", "TypeScript", "Go", "Ruby", "Rust"];

export default function BugFixerPage() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [result, setResult] = useState<FixBugsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFixBugs = async () => {
    if (!code.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please enter some code to debug.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const response = await fixBugs({ code, language });
      setResult(response);
    } catch (error) {
      console.error('Debugging failed:', error);
      toast({
        title: 'Debugging Failed',
        description: 'An error occurred while fixing the code. Please try again.',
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
      description: "Fixed code copied to clipboard.",
    });
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          AI Bug Fixer
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Paste your buggy code, select the language, and let AI provide the corrected version.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Enter Your Buggy Code</CardTitle>
          <CardDescription>Provide the code snippet you want to debug.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="language-select">Language</Label>
             <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger id="language-select" className="w-full sm:w-[240px]">
                    <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent>
                    {LANGUAGES.map((lang) => <SelectItem key={lang} value={lang}>{lang}</SelectItem>)}
                </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="code-input">Buggy Code</Label>
            <Textarea
              id="code-input"
              placeholder="Paste your buggy code here..."
              className="min-h-[200px] font-code text-sm"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={handleFixBugs} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Bug className="mr-2 h-4 w-4" />
              )}
              Fix Bug
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Scanning for bugs...</span>
        </div>
      )}

      {result && (
        <Card className="transition-all duration-500 animate-in fade-in-50">
          <CardHeader>
             <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Wrench className="h-5 w-5" />
                    Fixed Code
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(result.fixedCode)}>
                    <Copy className="h-4 w-4" />
                </Button>
              </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-md overflow-x-auto">
              <code className="font-code text-sm">{result.fixedCode}</code>
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
