import { activityLogs } from '@/lib/data';
import { LogsView } from '@/components/logs-view';

export default function LogsPage() {
  return <LogsView logs={activityLogs} />;
}
