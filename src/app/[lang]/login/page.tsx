import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';
import { LoginClient } from './login-client';

export default async function LoginPage({ params: { lang } }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(lang);
  return <LoginClient dictionary={dictionary} />;
}
