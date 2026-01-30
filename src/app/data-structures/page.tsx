
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DATA_STRUCTURES, DataStructure } from '@/lib/datastructures';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { AnimatePresence, motion } from 'framer-motion';

const dsCategories = [
    {
        title: "Linear",
        structures: DATA_STRUCTURES.filter(ds => ds.category === 'Linear')
    },
    {
        title: "Non-Linear",
        structures: DATA_STRUCTURES.filter(ds => ds.category === 'Non-Linear')
    },
    {
        title: "Hash-Based",
        structures: DATA_STRUCTURES.filter(ds => ds.category === 'Hash-Based')
    },
    {
        title: "Advanced",
        structures: DATA_STRUCTURES.filter(ds => ds.category === 'Advanced')
    }
];

export default function DataStructuresPage() {
  const [selectedDS, setSelectedDS] = useState<DataStructure | null>(DATA_STRUCTURES[0]);

  return (
    <div className="space-y-8">
       <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Interactive Data Structures Explorer
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl">
          Visualize, learn, and test your knowledge of all major data structures. Click on a topic to learn more.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 space-y-6 lg:sticky top-24">
            {dsCategories.map(category => (
                <Card key={category.title} className="bg-card/50">
                    <CardHeader>
                        <CardTitle className="text-xl font-headline">{category.title} Structures</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {category.structures.map(ds => (
                                <Badge
                                    key={ds.id}
                                    variant={selectedDS?.id === ds.id ? "default" : "secondary"}
                                    onClick={() => setSelectedDS(ds)}
                                    className="cursor-pointer text-sm font-medium transition-all hover:scale-105 hover:bg-primary/80"
                                >
                                    {ds.name}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
        
        <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
                {selectedDS ? (
                    <motion.div
                        key={selectedDS.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="min-h-[60vh] sticky top-24">
                            <CardHeader>
                                <CardTitle className="text-2xl font-headline text-primary">{selectedDS.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Image
                                    src={selectedDS.imageUrl}
                                    alt={`Visualization of ${selectedDS.name}`}
                                    width={600}
                                    height={400}
                                    data-ai-hint={selectedDS.imageHint}
                                    className="w-full h-auto rounded-lg border bg-muted"
                                />
                                <Separator />
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Description</h3>
                                    <p className="text-muted-foreground whitespace-pre-wrap">{selectedDS.description}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Use Cases</h3>
                                    <p className="text-muted-foreground whitespace-pre-wrap">{selectedDS.useCases}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ) : (
                    <div className="flex items-center justify-center text-muted-foreground min-h-[60vh] text-center p-8 border-2 border-dashed rounded-lg">
                        <p>Select a data structure from the left to view its details.</p>
                    </div>
                )}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
