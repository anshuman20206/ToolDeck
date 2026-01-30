'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, Target } from 'lucide-react';
import { matchResumeSkills } from '@/ai/flows/resume-matcher';
import type { MatchResumeSkillsOutput } from '@/ai/flows/resume-matcher';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export default function ResumeMatcherPage() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState<MatchResumeSkillsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleMatch = async () => {
    if (!resume.trim() || !jobDescription.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please provide both a resume and a job description.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const response = await matchResumeSkills({ resume, jobDescription });
      setResult(response);
    } catch (error) {
      console.error('Matching failed:', error);
      toast({
        title: 'Matching Failed',
        description: 'An error occurred while analyzing. Please try again.',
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
          Resume Skill Matcher
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Analyze how well your resume aligns with a job description and get actionable feedback.
        </p>
      </header>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Your Resume</CardTitle>
            </CardHeader>
            <CardContent>
                <Label htmlFor="resume-text" className="sr-only">Resume Text</Label>
                <Textarea
                    id="resume-text"
                    placeholder="Paste the full text of your resume here..."
                    className="min-h-[300px]"
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Job Description</CardTitle>
            </CardHeader>
            <CardContent>
                <Label htmlFor="jd-text" className="sr-only">Job Description</Label>
                <Textarea
                    id="jd-text"
                    placeholder="Paste the full text of the job description here..."
                    className="min-h-[300px]"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                />
            </CardContent>
        </Card>
      </div>

      <div className="flex justify-center">
            <Button size="lg" onClick={handleMatch} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Analyze Match
            </Button>
        </div>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Analyzing documents...</span>
        </div>
      )}

      {result && (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary"/>
                    Analysis Result
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <Label>Match Score</Label>
                        <span className="font-bold text-lg text-primary">{result.matchPercentage}%</span>
                    </div>
                    <Progress value={result.matchPercentage} className="w-full" />
                </div>
                
                <div>
                    <Label>Missing Keywords</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {result.missingKeywords.length > 0 ? (
                            result.missingKeywords.map(keyword => (
                                <Badge key={keyword} variant="secondary">{keyword}</Badge>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground">No major keywords seem to be missing. Great job!</p>
                        )}
                    </div>
                </div>
                
                <div>
                    <Label>Recommendations</Label>
                    <p className="text-sm text-muted-foreground mt-2 border p-3 rounded-md bg-muted/50">{result.recommendation}</p>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
