import { redirect } from 'next/navigation';

export default function Home() {
  // In a real app, you'd detect the user's preferred language
  // and redirect to the appropriate locale.
  // For this prototype, we'll just redirect to the default (English).
  redirect('/en/login');
}
