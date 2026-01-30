"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { convertCode } from "@/ai/flows/code-conversion";
import { useToast } from "@/hooks/use-toast";

const LANGUAGES = ["JavaScript", "Python", "Java", "C++", "TypeScript", "Go", "Ruby", "Rust"];

export default function CodeConverterPage() {
  const [sourceLanguage, setSourceLanguage] = useState("JavaScript");
  const [targetLanguage, setTargetLanguage] = useState("Python");
  const [sourceCode, setSourceCode] = useState("");
  const [convertedCode, setConvertedCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleConvert = async () => {
    if (!sourceCode.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter some code to convert.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setConvertedCode("");
    try {
      const result = await convertCode({
        sourceCode,
        sourceLanguage,
        targetLanguage,
      });
      setConvertedCode(result.convertedCode);
    } catch (error) {
      console.error("Conversion failed:", error);
      toast({
        title: "Conversion Failed",
        description: "An error occurred while converting the code. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
  };


  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          AI Code Converter
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Instantly convert code snippets between popular programming languages using AI.
        </p>
      </header>
      
      <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Source Language" />
                    </SelectTrigger>
                    <SelectContent>
                        {LANGUAGES.map((lang) => <SelectItem key={lang} value={lang}>{lang}</SelectItem>)}
                    </SelectContent>
                </Select>

                <Button variant="ghost" size="icon" onClick={handleSwapLanguages} className="hidden sm:inline-flex">
                    <ArrowRight className="h-5 w-5" />
                </Button>
                
                <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Target Language" />
                    </SelectTrigger>
                    <SelectContent>
                        {LANGUAGES.map((lang) => <SelectItem key={lang} value={lang}>{lang}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
                <Textarea
                    placeholder={`Enter ${sourceLanguage} code here...`}
                    className="min-h-[300px] font-code text-sm"
                    value={sourceCode}
                    onChange={(e) => setSourceCode(e.target.value)}
                />
                <div className="relative">
                    <Textarea
                        placeholder={`Converted ${targetLanguage} code will appear here...`}
                        className="min-h-[300px] font-code text-sm bg-muted/50"
                        value={convertedCode}
                        readOnly
                    />
                     {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-md">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    )}
                </div>
            </div>
            <div className="flex justify-end">
                 <Button onClick={handleConvert} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Convert Code
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
