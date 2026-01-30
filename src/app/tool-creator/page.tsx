// src/app/tool-creator/page.tsx
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Code, Bug, BrainCircuit, Wand2, Layers, Wrench, Save, Download, Copy, Trash2, LucideIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

type IconKey = 'Code' | 'Bug' | 'BrainCircuit' | 'Wand2' | 'Layers' | 'Wrench';

const ICONS: Record<IconKey, LucideIcon> = {
  Code,
  Bug,
  BrainCircuit,
  Wand2,
  Layers,
  Wrench,
};

type CustomTool = {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: IconKey;
};

export default function ToolCreatorPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [prompt, setPrompt] = useState('');
  const [icon, setIcon] = useState<IconKey>('Wrench');
  const [customTools, setCustomTools] = useState<CustomTool[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedTools = localStorage.getItem('customTools');
      if (savedTools) {
        setCustomTools(JSON.parse(savedTools));
      }
    } catch (error) {
        console.error("Failed to load tools from localStorage", error);
        localStorage.removeItem('customTools');
    }
  }, []);

  const PreviewIcon = useMemo(() => ICONS[icon] || Wrench, [icon]);

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrompt('');
    setIcon('Wrench');
  };

  const handleSave = () => {
    if (!name || !description || !prompt) {
      toast({ title: 'All fields are required to save a tool.', variant: 'destructive' });
      return;
    }
    const newTool: CustomTool = { id: Date.now().toString(), name, description, prompt, icon };
    const updatedTools = [...customTools, newTool];
    setCustomTools(updatedTools);
    localStorage.setItem('customTools', JSON.stringify(updatedTools));
    toast({ title: 'Tool Saved!', description: 'Your custom tool has been saved locally.' });
    resetForm();
  };
  
  const handleDelete = (id: string) => {
    const updatedTools = customTools.filter(tool => tool.id !== id);
    setCustomTools(updatedTools);
    localStorage.setItem('customTools', JSON.stringify(updatedTools));
    toast({ title: 'Tool Deleted!', description: 'Your custom tool has been removed.' });
  };

  const handleCopyPrompt = (promptToCopy: string) => {
    navigator.clipboard.writeText(promptToCopy);
    toast({ title: 'Prompt Copied!', description: 'The prompt has been copied to your clipboard.' });
  };

  const handleDownloadHtml = (tool: CustomTool) => {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale-1.0">
    <title>${tool.name}</title>
    <style>
        body { background-color: #121212; color: #e0e0e0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 2rem; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
        .container { border: 1px solid #333; border-radius: 12px; padding: 2rem; max-width: 700px; width: 100%; background-color: #1e1e1e; box-shadow: 0 4px 20px rgba(0,0,0,0.2); }
        h1 { color: #FF7F50; border-bottom: 2px solid #FF7F50; padding-bottom: 0.5rem; }
        p { color: #b0b0b0; line-height: 1.6; }
        pre { background-color: #282c34; padding: 1rem; border-radius: 8px; white-space: pre-wrap; word-wrap: break-word; font-family: 'Courier New', Courier, monospace; border: 1px solid #444; }
        code { color: #abb2bf; }
    </style>
</head>
<body>
    <div class="container">
        <h1>${tool.name}</h1>
        <p>${tool.description}</p>
        <h2>Prompt Template</h2>
        <pre><code>${tool.prompt.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
    </div>
</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tool.name.toLowerCase().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: 'Download Started', description: `Downloading ${a.download}...` });
  };
  
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">DIY Tool Creator</h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Build your own mini-tools using AI prompts. Your creations are saved in your browser and will be here when you return.
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <Card className="shadow-inner bg-card/50 lg:sticky top-24">
          <CardHeader>
            <CardTitle>Create a New Tool</CardTitle>
            <CardDescription>Fill out the details, save your tool, and it will appear in your collection.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="tool-name">Tool Name</Label>
              <Input id="tool-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Python Code Reviewer" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tool-desc">Short Description</Label>
              <Input id="tool-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A short, catchy description of what your tool does." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tool-icon">Tool Icon</Label>
              <Select onValueChange={(v) => setIcon(v as IconKey)} value={icon}>
                <SelectTrigger id="tool-icon">
                  <SelectValue placeholder="Select an icon" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(ICONS).map((iconKey) => (
                    <SelectItem key={iconKey} value={iconKey}>
                      <div className="flex items-center gap-2">
                        {React.createElement(ICONS[iconKey as IconKey], { className: "h-4 w-4" })}
                        {iconKey}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tool-prompt">Prompt Template</Label>
              <Textarea
                id="tool-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="You are an AI assistant that... Your prompt should clearly define the AI's role, task, and expected output."
                className="min-h-[150px] font-code"
              />
            </div>
            <div className="flex justify-end">
                <Button onClick={handleSave} size="lg"><Save className="mr-2 h-4 w-4" /> Save Tool</Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
            <div id="preview-section">
                <Label className="text-lg font-semibold">Live Preview</Label>
                <div className="mt-2 transition-all duration-300 rounded-lg ring-1 ring-primary/50 ring-offset-4 ring-offset-background p-4 bg-card shadow-lg shadow-primary/20">
                    <div className="flex items-start justify-between">
                      <div className="mb-4">
                          <PreviewIcon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold font-headline">{name || "Your Tool Name"}</h3>
                    <p className="text-muted-foreground min-h-[20px]">{description || "Your tool description appears here."}</p>
                </div>
            </div>

            {customTools.length > 0 && (
              <div id="tools-collection" className="space-y-4">
                  <Separator />
                  <h2 className="text-2xl font-bold font-headline">My Custom Tools</h2>
                  <div className="space-y-4">
                      {customTools.map(tool => (
                          <Card key={tool.id} className="group relative border border-border/20 bg-card/40 shadow-lg shadow-black/20 animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
                              <CardHeader>
                                  <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        {React.createElement(ICONS[tool.icon], { className: "h-8 w-8 text-primary" })}
                                        <div>
                                            <CardTitle className="font-headline text-xl">{tool.name}</CardTitle>
                                            <CardDescription>{tool.description}</CardDescription>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(tool.id)}>
                                        <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                                        <span className="sr-only">Delete Tool</span>
                                    </Button>
                                  </div>
                              </CardHeader>
                              <CardContent>
                                  <Label className="text-xs text-muted-foreground">Prompt</Label>
                                  <Textarea
                                      readOnly
                                      value={tool.prompt}
                                      className="font-code text-xs mt-1 min-h-[100px] max-h-[200px] bg-muted/30"
                                  />
                              </CardContent>
                              <CardFooter className="flex justify-end gap-2">
                                  <Button variant="outline" size="sm" onClick={() => handleCopyPrompt(tool.prompt)}>
                                      <Copy className="mr-2 h-4 w-4" /> Copy Prompt
                                  </Button>
                                  <Button variant="outline" size="sm" onClick={() => handleDownloadHtml(tool)}>
                                      <Download className="mr-2 h-4 w-4" /> Download HTML
                                  </Button>
                              </CardFooter>
                          </Card>
                      ))}
                  </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
