'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ActivityLog } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { Button } from './ui/button';
import { Bot, Loader2, AlertTriangle, Sparkles } from 'lucide-react';
import { analyzeLogs } from '@/app/(dashboard)/logs/actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import type { AnomalyDetectionToolOutput } from '@/ai/flows/anomaly-detection-tool';
import { useToast } from '@/hooks/use-toast';

interface LogsViewProps {
  logs: ActivityLog[];
}

export function LogsView({ logs }: LogsViewProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnomalyDetectionToolOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    const logString = logs
      .map(
        (log) =>
          `${log.timestamp.toISOString()} | User: ${log.user} | Action: ${
            log.action
          } | Details: ${log.details} | Status: ${log.status}`
      )
      .join('\n');

    const result = await analyzeLogs(logString);

    if (result.success) {
      setAnalysisResult(result.data);
      toast({
        title: 'Analysis Complete',
        description: `Found ${result.data.anomalies.length} potential anomalies.`,
      });
    } else {
      setError(result.error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: result.error,
      });
    }
    setIsLoading(false);
  };

  const getStatusBadge = (status: 'Success' | 'Failure' | 'Pending') => {
    switch (status) {
      case 'Success':
        return <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-green-600/20">Success</Badge>;
      case 'Failure':
        return <Badge variant="destructive">Failure</Badge>;
      case 'Pending':
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <div>
            <h1 className="text-2xl font-bold font-headline">Activity Logs</h1>
            <p className="text-muted-foreground">An overview of all system and user activities.</p>
        </div>
        <Button onClick={handleAnalyze} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Bot className="mr-2 h-4 w-4" />
              Analyze Logs
            </>
          )}
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">Timestamp</TableHead>
              <TableHead className="w-[150px]">User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[50px] text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id} className={log.isAnomaly ? 'bg-yellow-800/20' : ''}>
                <TableCell className="text-muted-foreground">
                  {formatDistanceToNow(log.timestamp, { addSuffix: true })}
                </TableCell>
                <TableCell className="font-medium">{log.user}</TableCell>
                <TableCell>
                  <div className="font-mono text-xs bg-muted/50 rounded px-2 py-1 inline-block mr-2">{log.action}</div>
                  <span className="text-muted-foreground">{log.details}</span>
                  </TableCell>
                <TableCell>{getStatusBadge(log.status)}</TableCell>
                <TableCell className="text-right">
                  {log.isAnomaly && (
                    <AlertTriangle className="h-4 w-4 text-accent" />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!analysisResult || !!error} onOpenChange={() => { setAnalysisResult(null); setError(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Log Analysis Report
            </AlertDialogTitle>
            <AlertDialogDescription>
              {analysisResult ? 'AI-powered analysis of system activity logs.' : 'An error occurred during analysis.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {analysisResult && (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                <div>
                    <h3 className="font-semibold mb-2">Summary</h3>
                    <p className="text-sm text-muted-foreground">{analysisResult.summary}</p>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Detected Anomalies ({analysisResult.anomalies.length})</h3>
                    {analysisResult.anomalies.length > 0 ? (
                        <ul className="list-disc list-inside space-y-2 text-sm text-accent">
                            {analysisResult.anomalies.map((anomaly, index) => (
                                <li key={index}>{anomaly}</li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">No new anomalies were detected.</p>
                    )}
                </div>
            </div>
          )}
          {error && (
            <div className="text-destructive bg-destructive/10 p-3 rounded-md">
                <p>{error}</p>
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => { setAnalysisResult(null); setError(null); }}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
