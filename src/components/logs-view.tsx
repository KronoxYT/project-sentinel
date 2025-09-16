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
import { Button } from './ui/button';
import { Bot, Loader2, AlertTriangle, Sparkles } from 'lucide-react';
import { analyzeLogs } from '@/app/[lang]/dashboard/logs/actions';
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
import type { getDictionary } from '@/lib/get-dictionary';
import { TimeAgo } from './ui/time-ago';

interface LogsViewProps {
  logs: ActivityLog[];
  dictionary: Awaited<ReturnType<typeof getDictionary>>;
}

export function LogsView({ logs, dictionary }: LogsViewProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnomalyDetectionToolOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const t = dictionary.logsPage;
  const common = dictionary.common;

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
        title: t.toast.completeTitle,
        description: t.toast.completeDescription.replace('{count}', result.data.anomalies.length.toString()),
      });
    } else {
      setError(result.error);
      toast({
        variant: 'destructive',
        title: t.toast.failedTitle,
        description: result.error,
      });
    }
    setIsLoading(false);
  };

  const getStatusBadge = (status: 'Success' | 'Failure' | 'Pending') => {
    switch (status) {
      case 'Success':
        return <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-green-600/20">{common.success}</Badge>;
      case 'Failure':
        return <Badge variant="destructive">{common.failure}</Badge>;
      case 'Pending':
        return <Badge variant="outline">{common.pending}</Badge>;
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <div>
            <h1 className="text-2xl font-bold font-headline">{t.title}</h1>
            <p className="text-muted-foreground">{t.description}</p>
        </div>
        <Button onClick={handleAnalyze} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t.analyzingButton}
            </>
          ) : (
            <>
              <Bot className="mr-2 h-4 w-4" />
              {t.analyzeButton}
            </>
          )}
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">{t.timestampColumn}</TableHead>
              <TableHead className="w-[150px]">{t.userColumn}</TableHead>
              <TableHead>{t.actionColumn}</TableHead>
              <TableHead>{common.status}</TableHead>
              <TableHead className="w-[50px] text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id} className={log.isAnomaly ? 'bg-yellow-800/20' : ''}>
                <TableCell className="text-muted-foreground">
                  <TimeAgo date={log.timestamp} />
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
              {t.analysisReport.title}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {analysisResult ? t.analysisReport.description : t.analysisReport.errorDescription}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {analysisResult && (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                <div>
                    <h3 className="font-semibold mb-2">{t.analysisReport.summary}</h3>
                    <p className="text-sm text-muted-foreground">{analysisResult.summary}</p>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">{t.analysisReport.detectedAnomalies.replace('{count}', analysisResult.anomalies.length.toString())}</h3>
                    {analysisResult.anomalies.length > 0 ? (
                        <ul className="list-disc list-inside space-y-2 text-sm text-accent">
                            {analysisResult.anomalies.map((anomaly, index) => (
                                <li key={index}>{anomaly}</li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">{t.analysisReport.noAnomalies}</p>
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
            <AlertDialogAction onClick={() => { setAnalysisResult(null); setError(null); }}>{t.analysisReport.close}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
