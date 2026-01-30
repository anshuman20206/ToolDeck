// src/app/api-tester/page.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Send, Trash2, Copy, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

type Header = {
  id: number;
  key: string;
  value: string;
};

type ApiResponse = {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
};

export default function ApiTesterPage() {
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState<Header[]>([{ id: 1, key: '', value: '' }]);
  const [body, setBody] = useState('');
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAddHeader = () => {
    setHeaders([...headers, { id: Date.now(), key: '', value: '' }]);
  };
  const handleHeaderChange = (id: number, field: 'key' | 'value', value: string) => {
    setHeaders(headers.map(h => h.id === id ? { ...h, [field]: value } : h));
  };
  const handleRemoveHeader = (id: number) => {
    setHeaders(headers.filter(h => h.id !== id));
  };
  const handleSendRequest = async () => {
    if (!url.trim()) {
      toast({ title: 'URL is required', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    setResponse(null);

    const requestHeaders: Record<string, string> = {};
    headers.forEach(h => {
      if (h.key.trim()) {
        requestHeaders[h.key.trim()] = h.value.trim();
      }
    });

    let requestBody: string | undefined = undefined;
    if (['POST', 'PUT', 'PATCH'].includes(method) && body.trim()) {
      try {
        JSON.parse(body); // Validate JSON
        requestBody = body;
        requestHeaders['Content-Type'] = 'application/json';
      } catch (error) {
        toast({ title: 'Invalid JSON in body', variant: 'destructive' });
        setIsLoading(false);
        return;
      }
    }

    try {
      const res = await fetch(url, {
        method,
        headers: requestHeaders,
        body: requestBody,
      });

      const responseHeaders: Record<string, string> = {};
      res.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      const responseData = await res.json();
      
      setResponse({
        status: res.status,
        statusText: res.statusText,
        headers: responseHeaders,
        data: responseData,
      });

    } catch (error: any) {
      toast({ title: 'Request Failed', description: error.message || 'An error occurred', variant: 'destructive' });
      setResponse({
        status: 500,
        statusText: 'Client-side Error',
        headers: {},
        data: { error: error.message }
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopyResponse = () => {
    if (response?.data) {
        navigator.clipboard.writeText(JSON.stringify(response.data, null, 2));
        toast({ title: "Response Copied!", description: "The response body has been copied to your clipboard." });
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          REST API Tester
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          A simplified version of Postman. Choose a method, add headers and a body, then see the formatted JSON response.
        </p>
      </header>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-2">
            <Select value={method} onValueChange={(v) => setMethod(v as HttpMethod)}>
              <SelectTrigger className="w-full sm:w-[120px] font-bold">
                <SelectValue placeholder="Method" />
              </SelectTrigger>
              <SelectContent>
                {['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].map(m => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input 
              placeholder="https://api.example.com/data" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleSendRequest} disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Send className="mr-2" />}
              Send
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="body" className="w-full">
            <TabsList>
              <TabsTrigger value="headers">Headers</TabsTrigger>
              <TabsTrigger value="body" disabled={method === 'GET' || method === 'DELETE'}>Body</TabsTrigger>
            </TabsList>
            <TabsContent value="headers" className="pt-4 space-y-2">
              {headers.map((header, index) => (
                <div key={header.id} className="flex gap-2 items-center">
                  <Input placeholder="Key" value={header.key} onChange={(e) => handleHeaderChange(header.id, 'key', e.target.value)} />
                  <Input placeholder="Value" value={header.value} onChange={(e) => handleHeaderChange(header.id, 'value', e.target.value)} />
                  <Button variant="ghost" size="icon" onClick={() => handleRemoveHeader(header.id)} disabled={headers.length <= 1 && index === 0}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={handleAddHeader}><PlusCircle className="mr-2"/> Add Header</Button>
            </TabsContent>
            <TabsContent value="body" className="pt-4">
              <Label htmlFor="body-input" className="mb-2 block">JSON Body</Label>
              <Textarea
                id="body-input"
                placeholder={`{
  "key": "value"
}`}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="min-h-[200px] font-code text-sm"
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground p-8">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Awaiting response...</span>
        </div>
      )}

      {response && (
        <Card className="animate-in fade-in-50 duration-500">
            <CardHeader>
                <CardTitle>Response</CardTitle>
                <div className="flex items-center gap-4 text-sm">
                    <Badge variant={response.status >= 200 && response.status < 300 ? "default" : "destructive"} className="text-base">
                        Status: {response.status} {response.statusText}
                    </Badge>
                </div>
            </CardHeader>
          <CardContent>
             <Tabs defaultValue="body" className="w-full">
                <TabsList>
                  <TabsTrigger value="body">Body</TabsTrigger>
                  <TabsTrigger value="headers">Headers</TabsTrigger>
                </TabsList>
                <TabsContent value="body" className="pt-4 relative">
                   <Button variant="ghost" size="icon" className="absolute top-4 right-2 h-8 w-8" onClick={handleCopyResponse}>
                        <Copy className="h-4 w-4" />
                   </Button>
                   <pre className="bg-muted p-4 rounded-md overflow-x-auto min-h-[200px]">
                        <code className="font-code text-sm">{JSON.stringify(response.data, null, 2)}</code>
                   </pre>
                </TabsContent>
                <TabsContent value="headers" className="pt-4">
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                        <code className="font-code text-sm">{JSON.stringify(response.headers, null, 2)}</code>
                    </pre>
                </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
