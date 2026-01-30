'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { generateTechNews, GenerateTechNewsOutput } from '@/ai/flows/tech-news-generator';
import { useToast } from '@/hooks/use-toast';
import { RefreshCw, Newspaper } from "lucide-react";

type NewsItem = GenerateTechNewsOutput['news'][0];

export default function TechNewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchNews = async () => {
    setIsLoading(true);
    setNews([]);
    try {
      const result = await generateTechNews();
      setNews(result.news);
    } catch (error) {
      console.error("Failed to fetch tech news:", error);
      toast({
        title: "Failed to load news",
        description: "There was an issue fetching the latest tech news. Please try refreshing.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const NewsCard = ({ headline, summary, category, date }: NewsItem) => (
    <Card className="flex flex-col h-full transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20">
      <CardHeader>
        <Badge variant="secondary" className="w-fit mb-2">{category}</Badge>
        <CardTitle className="text-lg font-bold font-headline">{headline}</CardTitle>
        <CardDescription>{new Date(date).toLocaleDateString()}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">{summary}</p>
      </CardContent>
    </Card>
  );

  const NewsCardSkeleton = () => (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <Skeleton className="h-5 w-24 mb-2" />
        <Skeleton className="h-6 w-full mb-1" />
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-4 w-20 mt-1" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              AI-Powered Tech News
            </h1>
            <p className="text-muted-foreground md:text-xl max-w-2xl">
              Your daily feed of trending articles, summarized by Gemini.
            </p>
        </div>
        <Button onClick={fetchNews} disabled={isLoading} variant="outline">
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
        </Button>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => <NewsCardSkeleton key={i} />)}
        </div>
      ) : news.length > 0 ? (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 animate-in fade-in-50 duration-500">
            {news.map((item, index) => <NewsCard key={index} {...item} />)}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-4 p-8 text-center min-h-[40vh]">
              <Newspaper className="h-24 w-24 text-muted-foreground/20" />
              <p className="text-muted-foreground">Could not load news stories.</p>
              <Button onClick={fetchNews} variant="default">Try Again</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
