import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';
import { ProfileClient } from './profile-client';

export default async function ProfilePage({ params }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(params.lang);
  return <ProfileClient dictionary={dictionary} />;
}
