import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';
import { LoginClient } from './login-client';

export default async function LoginPage({ params }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(params.lang);
  return <LoginClient dictionary={dictionary} />;
}
