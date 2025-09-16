'use server';

import { anomalyDetectionTool } from '@/ai/flows/anomaly-detection-tool';

export async function analyzeLogs(logs: string) {
  try {
    const result = await anomalyDetectionTool({ logs });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error analyzing logs:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return { success: false, error: errorMessage };
  }
}
