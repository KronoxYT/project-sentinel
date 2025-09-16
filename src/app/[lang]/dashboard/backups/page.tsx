import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { backups } from '@/lib/data';
import { MoreHorizontal, HardDrive } from 'lucide-react';
import { TimeAgo } from '@/components/ui/time-ago';
import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';

export default async function BackupsPage({ params: { lang } }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(lang);
  const t = dictionary.backupsPage;
  const common = dictionary.common;

  const getStatusBadge = (status: 'Completed' | 'In Progress' | 'Failed') => {
    switch (status) {
      case 'Completed':
        return <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-green-600/20">{common.completed}</Badge>;
      case 'In Progress':
        return <Badge variant="outline" className="text-primary border-primary/50">{common.inProgress}</Badge>;
      case 'Failed':
        return <Badge variant="destructive">{common.failed}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <div>
                <CardTitle className="flex items-center gap-2">
                    <HardDrive className="h-6 w-6" />
                    {t.title}
                </CardTitle>
                <CardDescription>
                    {t.description}
                </CardDescription>
            </div>
            <Button>{t.createBackup}</Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t.projectColumn}</TableHead>
              <TableHead>{t.dateColumn}</TableHead>
              <TableHead>{common.status}</TableHead>
              <TableHead className="hidden md:table-cell">{t.sizeColumn}</TableHead>
              <TableHead className="hidden md:table-cell">{t.versionColumn}</TableHead>
              <TableHead>
                <span className="sr-only">{common.actions}</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {backups.map((backup) => (
              <TableRow key={backup.id}>
                <TableCell className="font-medium">
                  <div className="font-medium">{backup.projectName}</div>
                  <div className="text-sm text-muted-foreground">
                    ID: {backup.projectId}
                  </div>
                </TableCell>
                <TableCell>
                    <TimeAgo date={backup.timestamp} />
                </TableCell>
                <TableCell>{getStatusBadge(backup.status)}</TableCell>
                <TableCell className="hidden md:table-cell">{backup.size}</TableCell>
                <TableCell className="hidden md:table-cell font-mono text-xs">{backup.version}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{t.actions.label}</DropdownMenuLabel>
                      <DropdownMenuItem>{t.actions.restore}</DropdownMenuItem>
                      <DropdownMenuItem>{t.actions.download}</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive hover:!text-destructive-foreground hover:!bg-destructive">
                        {t.actions.delete}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
