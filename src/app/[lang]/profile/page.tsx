import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';
import { ProfileClient } from './profile-client';

export default async function ProfilePage({ params: { lang } }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(lang);
  return <ProfileClient dictionary={dictionary} />;
}
