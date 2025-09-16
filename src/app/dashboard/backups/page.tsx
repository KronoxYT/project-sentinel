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
import { format } from 'date-fns';
import { MoreHorizontal, HardDrive } from 'lucide-react';
import { TimeAgo } from '@/components/ui/time-ago';

export default function BackupsPage() {
  const getStatusBadge = (status: 'Completed' | 'In Progress' | 'Failed') => {
    switch (status) {
      case 'Completed':
        return <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-green-600/20">{status}</Badge>;
      case 'In Progress':
        return <Badge variant="outline" className="text-primary border-primary/50">{status}</Badge>;
      case 'Failed':
        return <Badge variant="destructive">{status}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <div>
                <CardTitle className="flex items-center gap-2">
                    <HardDrive className="h-6 w-6" />
                    Backup History
                </CardTitle>
                <CardDescription>
                    Review and manage all project backups.
                </CardDescription>
            </div>
            <Button>Create Backup</Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Size</TableHead>
              <TableHead className="hidden md:table-cell">Version</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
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
                  <div className="flex flex-col">
                    <span title={format(backup.timestamp, 'PPP p')}>
                      <TimeAgo date={backup.timestamp} />
                    </span>
                    <span className="text-xs text-muted-foreground">
                      <TimeAgo date={backup.timestamp} />
                    </span>
                  </div>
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
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>Restore from this version</DropdownMenuItem>
                      <DropdownMenuItem>Download</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive hover:!text-destructive-foreground hover:!bg-destructive">
                        Delete Backup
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
