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
import { activityLogs, projects } from '@/lib/data';
import { ArrowUpRight, Bot, FolderKanban, GitBranch, Users } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CreateProjectDialog } from '@/components/create-project-dialog';
import { TimeAgo } from '@/components/ui/time-ago';
import { format } from 'date-fns';
import { Locale } from '@/i18n-config';
import { getDictionary } from '@/lib/get-dictionary';

export default async function Dashboard({ params: { lang } }: { params: { lang: Locale }}) {
  const anomaliesCount = activityLogs.filter(log => log.isAnomaly).length;
  const recentProjects = projects.slice(0, 5);
  const dictionary = await getDictionary(lang);
  const t = dictionary.dashboard;
  const common = dictionary.common;

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.totalProjects}</CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">{t.projectsSinceLastMonth}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.activeRepositories}</CardTitle>
            <GitBranch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter(p => p.status === 'Active').length}</div>
            <p className="text-xs text-muted-foreground">{t.syncedWithGitHub}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.anomaliesDetected}</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{anomaliesCount}</div>
            <p className="text-xs text-muted-foreground">{t.inLast24h}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.activeSessions}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">{t.fromAuthorizedDevice}</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
                <CardTitle>{t.projectsTitle}</CardTitle>
                <CardDescription>
                    {t.projectsDescription}
                </CardDescription>
            </div>
            <div className="ml-auto flex items-center gap-2">
                <Link href={`/${lang}/dashboard/projects`}>
                    <Button
                        size="sm"
                        variant="outline"
                        className="h-7 gap-1"
                    >
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            {common.viewAll}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                    </Button>
                </Link>
                <CreateProjectDialog dictionary={dictionary} />
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.projectName}</TableHead>
                <TableHead className="hidden md:table-cell">{t.template}</TableHead>
                <TableHead>{common.status}</TableHead>
                <TableHead className="hidden md:table-cell">{t.lastBackup}</TableHead>
                <TableHead className="text-right">{common.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <div className="font-medium">{project.name}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      {project.repoUrl}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{project.template}</TableCell>
                  <TableCell>
                    <Badge variant={project.status === 'Active' ? 'default' : 'secondary'} className={project.status === 'Active' ? 'bg-green-600/20 text-green-400 border-green-600/20' : ''}>
                      {project.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <TimeAgo date={project.lastBackup} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      {t.manageButton}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
