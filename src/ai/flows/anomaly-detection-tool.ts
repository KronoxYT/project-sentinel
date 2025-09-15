// AnomalyDetectionTool flow to analyze logs and detect anomalous patterns.

'use server';

/**
 * @fileOverview An anomaly detection AI agent that analyzes logs to identify unusual patterns.
 *
 * - anomalyDetectionTool - A function that handles the log analysis process.
 * - AnomalyDetectionToolInput - The input type for the anomalyDetectionTool function.
 * - AnomalyDetectionToolOutput - The return type for the anomalyDetectionTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionToolInputSchema = z.object({
  logs: z.string().describe('The activity logs to analyze.'),
});
export type AnomalyDetectionToolInput = z.infer<typeof AnomalyDetectionToolInputSchema>;

const AnomalyDetectionToolOutputSchema = z.object({
  anomalies: z.array(z.string()).describe('The list of detected anomalies.'),
  summary: z.string().describe('A summary of the analysis.'),
});
export type AnomalyDetectionToolOutput = z.infer<typeof AnomalyDetectionToolOutputSchema>;

export async function anomalyDetectionTool(input: AnomalyDetectionToolInput): Promise<AnomalyDetectionToolOutput> {
  return anomalyDetectionFlow(input);
}

const anomalyDetectionPrompt = ai.definePrompt({
  name: 'anomalyDetectionPrompt',
  input: {schema: AnomalyDetectionToolInputSchema},
  output: {schema: AnomalyDetectionToolOutputSchema},
  prompt: `You are a security expert analyzing system activity logs to identify potential anomalies.

  Analyze the following logs and identify any unusual patterns or potential security threats. Provide a summary of the analysis and a list of detected anomalies.
  \nLogs:\n{{{logs}}}`,
});

const anomalyDetectionFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionFlow',
    inputSchema: AnomalyDetectionToolInputSchema,
    outputSchema: AnomalyDetectionToolOutputSchema,
  },
  async input => {
    const {output} = await anomalyDetectionPrompt(input);
    return output!;
  }
);
