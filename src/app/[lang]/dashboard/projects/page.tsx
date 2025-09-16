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
import { projects } from '@/lib/data';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { CreateProjectDialog } from '@/components/create-project-dialog';
import { TimeAgo } from '@/components/ui/time-ago';
import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';

export default async function ProjectsPage({ params: { lang } }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(lang);
  const t = dictionary.projectsPage;
  const common = dictionary.common;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>{t.title}</CardTitle>
                <CardDescription>{t.description}</CardDescription>
            </div>
            <CreateProjectDialog dictionary={dictionary} />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t.projectColumn}</TableHead>
              <TableHead>{common.status}</TableHead>
              <TableHead className="hidden md:table-cell">{dictionary.dashboard.template}</TableHead>
              <TableHead className="hidden md:table-cell">{dictionary.dashboard.lastBackup}</TableHead>
              <TableHead>
                <span className="sr-only">{common.actions}</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">
                    <div className="font-medium">{project.name}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      {project.owner}
                    </div>
                </TableCell>
                <TableCell>
                  <Badge variant={project.status === 'Active' ? 'default' : 'secondary'} className={project.status === 'Active' ? 'bg-green-600/20 text-green-400 border-green-600/20' : ''}>
                    {project.status === 'Active' ? common.active : project.status === 'Archived' ? common.archived : common.maintenance}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{project.template}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <TimeAgo date={project.lastBackup} />
                </TableCell>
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
                      <DropdownMenuItem>{t.actions.manage}</DropdownMenuItem>
                      <DropdownMenuItem>{t.actions.backupNow}</DropdownMenuItem>
                      <DropdownMenuItem>{t.actions.archive}</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive hover:!text-destructive-foreground hover:!bg-destructive">{t.actions.delete}</DropdownMenuItem>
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
