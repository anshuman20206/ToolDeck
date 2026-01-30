
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, BrainCircuit, Search } from 'lucide-react';
import { explainAnswer, ExplainAnswerOutput } from '@/ai/flows/interview-answer-explanation';
import { useToast } from '@/hooks/use-toast';

const TOPICS_LIST = {
  'Data Structures & Algorithms': [
    'Arrays', 'Linked Lists', 'Stacks and Queues', 'Trees (Binary Tree, BST)', 'Graphs', 'Hashing', 
    'Recursion and Backtracking', 'Dynamic Programming', 'Sorting Algorithms (Merge, Quick, Bubble)', 
    'Searching Algorithms (Binary Search, Linear)', 'Bit Manipulation', 'Greedy Algorithms', 
    'Divide and Conquer', 'Sliding Window Technique', 'Two Pointer Approach', 'String Matching (KMP, Rabin-Karp)', 
    'Trie', 'Heap and Priority Queue', 'Union-Find (Disjoint Set)', 'Topological Sort', 
    'Dijkstra’s Algorithm', 'Bellman-Ford Algorithm', 'Time & Space Complexity Analysis'
  ],
  'Systems & Design': [
    'Operating System Basics', 'Process Scheduling', 'Memory Management', 'Deadlocks and Semaphores', 
    'Networking Basics (TCP/IP, OSI)', 'HTTP vs HTTPS', 'Database Normalization', 'SQL Joins and Indexing', 
    'ACID Properties', 'OOP Principles', 'Design Patterns (Singleton, Factory)', 
    'System Design Basics (Scalability, Load Balancing)', 'REST APIs', 'Version Control with Git'
  ],
};

export default function InterviewPrepPage() {
  const [customQuestion, setCustomQuestion] = useState('');
  const [explanation, setExplanation] = useState<ExplainAnswerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeQuery, setActiveQuery] = useState('');
  const { toast } = useToast();

  const handleQuery = async (query: string) => {
    if (!query.trim()) {
      toast({ title: 'Question cannot be empty.', variant: 'destructive' });
      return;
    }
    setActiveQuery(query);
    setExplanation(null);
    setIsLoading(true);
    try {
      const result = await explainAnswer({ answer: query });
      setExplanation(result);
    } catch (error) {
      console.error('Explanation failed:', error);
      toast({
        title: 'Explanation Failed',
        description: 'An error occurred while generating the explanation.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTopicClick = (topic: string) => {
    const prompt = `Explain the topic '${topic}' in a concise and interview-ready manner. Include key points, examples, and common follow-up questions if relevant.`;
    handleQuery(prompt);
  };
  
  const handleCustomQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = `Answer this computer science interview question clearly and concisely: '${customQuestion}'`;
    handleQuery(prompt);
  };

  return (
    <div className="flex flex-col flex-grow space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          AI-Powered Interview Prep Hub
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Master interview topics with AI-powered explanations and custom Q&A.
        </p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8 items-start flex-grow">
        <div className="lg:col-span-1 lg:sticky top-24 space-y-4">
           <h2 className="text-2xl font-bold font-headline">Explore Topics</h2>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Ask a Custom Question</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCustomQuestionSubmit} className="flex flex-col sm:flex-row gap-2">
                        <Input
                            type="text"
                            value={customQuestion}
                            onChange={(e) => setCustomQuestion(e.target.value)}
                            placeholder="e.g., What is BFS?"
                            className="flex-grow"
                        />
                        <Button type="submit" disabled={isLoading && activeQuery.includes(customQuestion)}>
                        {isLoading && activeQuery.includes(customQuestion) ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                        Ask
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card className="max-h-[60vh] overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-lg">Browse Topics</CardTitle>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[45vh] pr-4">
                        {Object.entries(TOPICS_LIST).map(([category, topics]) => (
                            <div key={category} className="mb-6">
                                <h3 className="font-semibold text-primary mb-3">{category}</h3>
                                <div className="flex flex-col gap-1">
                                    {topics.map(topic => (
                                        <button
                                            key={topic}
                                            onClick={() => handleTopicClick(topic)}
                                            disabled={isLoading && activeQuery.includes(topic)}
                                            className="text-left text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 p-2 rounded-md transition-colors disabled:opacity-50 disabled:pointer-events-none"
                                        >
                                            {topic}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold font-headline">AI Explanation</h2>
            <Card className="min-h-[calc(100vh-12rem)]">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 text-primary" />
                        Result
                    </CardTitle>
                    <CardDescription className="truncate h-5">
                        {activeQuery ? `Showing results for: "${activeQuery.substring(0, 80)}..."` : 'Select a topic or ask a question to begin.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground p-8">
                            <Loader2 className="h-8 w-8 animate-spin" />
                            <p>Generating explanation...</p>
                        </div>
                    ) : explanation ? (
                         <div className="prose prose-sm prose-invert max-w-none whitespace-pre-wrap">
                            {explanation.explanation}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8">
                            <p>Your explanation will appear here.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
