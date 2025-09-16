import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';
import { CommandsClient } from './commands-client';

export default async function CommandsPage({ params: { lang } }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(lang);
  return <CommandsClient dictionary={dictionary} />;
}
