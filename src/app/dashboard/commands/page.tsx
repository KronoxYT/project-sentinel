'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Terminal, ChevronRight } from 'lucide-react';

interface CommandHistory {
  command: string;
  output: string;
}

export default function CommandsPage() {
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isProcessing) return;

    const commandInput = inputValue.trim();
    const command = commandInput.toLowerCase();
    
    if (command === 'clear') {
      setHistory([]);
      setInputValue('');
      return;
    }

    setIsProcessing(true);

    // Simulate command processing
    setTimeout(() => {
      let output = ``;
      if (command === 'help') {
        output = 'Available commands: \n- `list projects` \n- `check status` \n- `clear`';
      } else if (command === 'list projects') {
        output = 'Listing projects...\n- Sentinel-UI\n- MCP-Core-API\n- Data-Processor';
      } else if (command === 'check status') {
        output = 'All systems nominal.';
      }
      else {
        output = `Command not found: \`${commandInput}\`. Type 'help' for a list of commands.`;
      }

      setHistory((prev) => [...prev, { command: commandInput, output }]);
      setInputValue('');
      setIsProcessing(false);
    }, 500);
  };

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Terminal /> Command Interface
        </CardTitle>
        <CardDescription>
          Execute system commands directly. Type `help` for a list of available commands.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <div className="flex-1 bg-muted/50 rounded-lg p-4 font-mono text-sm overflow-y-auto">
          <div className="flex flex-col gap-4">
            {history.map((item, index) => (
              <div key={index}>
                <div className="flex items-center gap-2 text-primary">
                  <ChevronRight className="h-4 w-4" />
                  <span>{item.command}</span>
                </div>
                <div className="text-muted-foreground whitespace-pre-wrap pl-6">
                  {item.output}
                </div>
              </div>
            ))}
             {isProcessing && (
              <div className="flex items-center gap-2 text-muted-foreground animate-pulse">
                <ChevronRight className="h-4 w-4" />
                <span>{inputValue}</span>
              </div>
            )}
          </div>
        </div>
        <form onSubmit={handleCommandSubmit}>
          <div className="relative">
            <ChevronRight className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter command..."
              className="pl-10 font-mono"
              autoFocus
              disabled={isProcessing}
            />
            <Button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 h-8" disabled={isProcessing}>
              Execute
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
