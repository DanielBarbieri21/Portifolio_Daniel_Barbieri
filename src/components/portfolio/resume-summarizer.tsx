"use client";

import { useState } from "react";
import { summarizeResume } from "@/ai/flows/resume-summary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ResumeSummarizer() {
  const [query, setQuery] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setSummary("");
    try {
      const result = await summarizeResume({ query });
      setSummary(result.summary);
    } catch (error) {
      console.error("Error summarizing resume:", error);
      toast({
        title: "Erro ao resumir",
        description: "Não foi possível gerar o resumo. Por favor, tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12">
      <Card className="bg-background/50">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-xl md:text-2xl font-headline">
            <Sparkles className="h-6 w-6 text-primary" />
            <span>Resumo do Currículo com IA</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground mb-4">
            Peça à IA para resumir meu currículo com foco em uma habilidade ou experiência específica (ex: "experiência com React e Node.js").
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex: experiência com desenvolvimento backend em Java..."
              className="flex-1"
              disabled={isLoading}
              onKeyDown={(e) => e.key === 'Enter' && handleSummarize()}
            />
            <Button onClick={handleSummarize} disabled={isLoading || !query.trim()} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Gerando...
                </>
              ) : (
                "Gerar Resumo"
              )}
            </Button>
          </div>
          {summary && (
            <div className="mt-6 p-4 border rounded-lg bg-muted/50 whitespace-pre-line">
              <p className="text-muted-foreground">{summary}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
