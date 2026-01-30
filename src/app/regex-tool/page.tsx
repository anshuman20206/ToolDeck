'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, Copy, Info } from 'lucide-react';
import { generateRegex } from '@/ai/flows/regex-generator';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

export default function RegexToolPage() {
  const [description, setDescription] = useState('');
  const [regex, setRegex] = useState('');
  const [explanation, setExplanation] = useState('');
  const [testString, setTestString] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateRegex = async () => {
    if (!description.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please enter a description to generate regex.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setRegex('');
    setExplanation('');
    try {
      const result = await generateRegex({ description });
      setRegex(result.regex);
      setExplanation(result.explanation);
    } catch (error) {
      console.error('Regex generation failed:', error);
      toast({
        title: 'Generation Failed',
        description: 'An error occurred while generating the regex. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const highlightedText = useMemo(() => {
    if (!regex || !testString) {
      return { __html: testString };
    }
    try {
      const re = new RegExp(regex, 'g');
      return {
        __html: testString.replace(re, (match) => `<mark class="bg-primary/30 text-primary-foreground px-1 rounded">${match}</mark>`),
      };
    } catch (error) {
      // Invalid regex, return original string
      return { __html: testString };
    }
  }, [regex, testString]);
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Regex copied to clipboard.",
    });
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Regex Generator + Tester
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Generate regular expressions from plain English using AI, and test them against your text in real-time.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>AI Regex Generator</CardTitle>
          <CardDescription>Describe the pattern you want to match.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="e.g., find all 10-digit phone numbers"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <Button onClick={handleGenerateRegex} disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate Regex
          </Button>
        </CardContent>
      </Card>
      
      {(isLoading || regex) && (
        <div className="space-y-4 transition-all duration-500 animate-in fade-in-50">
          <Card>
            <CardHeader>
               <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    Generated Regex
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(regex)}>
                    <Copy className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center gap-2 text-muted-foreground min-h-[40px]">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Generating...</span>
                </div>
              ) : (
                <code className="font-code text-base bg-muted p-3 rounded-md block text-primary">{regex}</code>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {explanation && (
         <Card className="transition-all duration-500 animate-in fade-in-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Info className="h-4 w-4" />
                Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{explanation}</p>
            </CardContent>
          </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Live Tester</CardTitle>
          <CardDescription>Enter text to test your regex against.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="test-string">Test String</Label>
            <Textarea
              id="test-string"
              placeholder="Enter the text to test your regex against..."
              value={testString}
              onChange={(e) => setTestString(e.target.value)}
              className="min-h-[150px]"
            />
          </div>
          <div>
            <h3 className="text-sm font-medium mb-2">Matched Results</h3>
            <Card className="min-h-[100px] bg-muted/50">
              <CardContent className="p-4">
                {testString ? (
                  <p
                    className="whitespace-pre-wrap"
                    dangerouslySetInnerHTML={highlightedText}
                  />
                ) : (
                  <p className="text-muted-foreground">Results will appear here.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
