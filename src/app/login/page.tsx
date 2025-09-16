import { redirect } from 'next/navigation';

// This page is obsolete because the login is now under /[lang]/login
export default function LoginPage() {
  redirect('/');
}
