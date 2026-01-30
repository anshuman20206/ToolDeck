// src/app/markdown-previewer/page.tsx
'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const placeholder = `# Welcome to your Markdown Previewer!

## Features
- **Real-time** preview
- GitHub Flavored Markdown (**GFM**)
- *Easy to use*

### Code Blocks
\`\`\`javascript
function greet() {
  console.log("Hello, World!");
}
\`\`\`

### Blockquotes
> Technology is best when it brings people together.

### Lists
1. First item
2. Second item
   - Nested item
   - Another nested item

[Learn more about Markdown](https://www.markdownguide.org)
`;

export default function MarkdownPreviewerPage() {
  const [markdown, setMarkdown] = useState(placeholder);

  return (
    <div className="flex flex-col h-full space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Markdown to HTML Previewer
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          A real-time editor with a preview pane that supports GitHub-flavored Markdown.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8 flex-1 min-h-[60vh]">
        <div className="flex flex-col">
          <h2 className="text-xl font-bold font-headline mb-2">Editor</h2>
          <Textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="flex-1 w-full font-mono text-sm resize-none"
            placeholder="Type your markdown here..."
          />
        </div>
        <div className="flex flex-col">
            <h2 className="text-xl font-bold font-headline mb-2">Preview</h2>
            <Card className="flex-1 w-full overflow-auto">
                <CardContent className="p-6">
                <article className="prose prose-sm prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {markdown}
                    </ReactMarkdown>
                </article>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
