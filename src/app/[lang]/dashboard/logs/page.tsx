import { activityLogs } from '@/lib/data';
import { LogsView } from '@/components/logs-view';
import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';

export default async function LogsPage({ params: { lang } }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(lang);
  return <LogsView logs={activityLogs} dictionary={dictionary} />;
}
