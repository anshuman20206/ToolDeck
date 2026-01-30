
// src/app/community-wall/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Send, Loader2, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs, startAfter, DocumentData, QueryDocumentSnapshot, Timestamp } from 'firebase/firestore';
import { formatDistanceToNow } from 'date-fns';

type Thought = {
  id: string;
  content: string;
  timestamp: Timestamp;
};

export default function CommunityWallPage() {
  const [newThought, setNewThought] = useState('');
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [lastVisible, setLastVisible] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const { toast } = useToast();

  const fetchThoughts = async (initial = false) => {
    if (initial) {
      setIsLoading(true);
      setThoughts([]); // Reset thoughts on initial load
    } else {
      setIsLoadingMore(true);
    }

    try {
      let thoughtsQuery;
      const thoughtsRef = collection(db, "communityWall");
      
      if (initial || !lastVisible) {
        thoughtsQuery = query(thoughtsRef, orderBy("timestamp", "desc"), limit(5));
      } else {
        thoughtsQuery = query(thoughtsRef, orderBy("timestamp", "desc"), startAfter(lastVisible), limit(5));
      }

      const documentSnapshots = await getDocs(thoughtsQuery);

      const newThoughts = documentSnapshots.docs.map(doc => ({
        id: doc.id,
        content: doc.data().content,
        timestamp: doc.data().timestamp,
      } as Thought));

      const lastDoc = documentSnapshots.docs[documentSnapshots.docs.length - 1];
      setLastVisible(lastDoc || null);

      if (newThoughts.length < 5) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }
      
      setThoughts(prev => initial ? newThoughts : [...prev, ...newThoughts]);

    } catch (error) {
      console.error("Error fetching thoughts:", error);
      toast({
        title: "Error",
        description: "Could not fetch community thoughts. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };
  
  useEffect(() => {
    fetchThoughts(true);
  }, []);


  const handleSubmit = async () => {
    if (!newThought.trim()) {
      toast({ title: 'Message cannot be empty.', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "communityWall"), {
        content: newThought,
        timestamp: serverTimestamp(),
      });
      setNewThought('');
      toast({ title: 'Thought Posted!', description: "Your message has been added to the wall." });
      setLastVisible(null); // Reset pagination
      await fetchThoughts(true); // Refetch thoughts
    } catch (error) {
      console.error("Error posting thought:", error);
      toast({
        title: "Submission Failed",
        description: "Your message could not be posted. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Community Wall</h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Share short thoughts, ideas, or tech struggles anonymously with the community.
        </p>
      </header>
      
      <Card className="shadow-lg bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="thought-input">Share your thoughts anonymously...</Label>
                <Textarea
                    id="thought-input"
                    value={newThought}
                    onChange={(e) => setNewThought(e.target.value)}
                    placeholder="e.g., Just solved a bug that took me 3 hours..."
                    className="min-h-[100px] bg-background/50"
                />
            </div>
            <div className="flex justify-end">
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                    Post Thought
                </Button>
            </div>
          </CardContent>
      </Card>

      <div className="space-y-4">
          <h2 className="text-2xl font-bold font-headline">Recent Thoughts</h2>
          <Separator />
          {isLoading ? (
            <div className="flex justify-center items-center gap-2 text-muted-foreground p-8">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Loading recent thoughts...</span>
            </div>
          ) : thoughts.length > 0 ? (
            <div className="space-y-4">
                {thoughts.map((thought) => (
                    <Card key={thought.id} className="bg-card/60 shadow-md animate-in fade-in-50 slide-in-from-bottom-2 duration-500 overflow-hidden">
                        <div className="flex">
                            <div className="w-1.5 bg-primary"></div>
                            <div className="p-4 flex-1">
                                <p className="text-card-foreground mb-4 text-base">{thought.content}</p>
                                <p className="text-xs text-muted-foreground text-right">
                                    {thought.timestamp ? `Posted ${formatDistanceToNow(thought.timestamp.toDate(), { addSuffix: true })}` : 'just now'}
                                </p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground p-8">
                <p>The wall is quiet right now. Be the first to share a thought!</p>
            </div>
          )}

          {hasMore && !isLoading && (
            <div className="flex justify-center pt-4">
                <Button variant="outline" onClick={() => fetchThoughts()} disabled={isLoadingMore}>
                    {isLoadingMore ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Show More
                </Button>
            </div>
          )}
      </div>
    </div>
  );
}
