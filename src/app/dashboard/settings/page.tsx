import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        <CardDescription>Manage your account and application settings.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <p className="text-muted-foreground">
            This is where you'll be able to configure your preferences for Project Sentinel.
          </p>
          <p className="text-sm text-muted-foreground">
            (Settings page is currently under construction)
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
