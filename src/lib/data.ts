export type Project = {
  id: string;
  name: string;
  template: 'React' | 'Node.js' | 'Python' | 'Other';
  status: 'Active' | 'Archived' | 'Maintenance';
  lastBackup: Date;
  owner: string;
  repoUrl: string;
};

export type ActivityLog = {
  id: string;
  timestamp: Date;
  user: string;
  action: string;
  details: string;
  status: 'Success' | 'Failure' | 'Pending';
  isAnomaly?: boolean;
};

export type Backup = {
  id: string;
  projectId: string;
  projectName: string;
  timestamp: Date;
  status: 'Completed' | 'In Progress' | 'Failed';
  size: string;
  version: string;
};

export const projects: Project[] = [
  {
    id: 'proj-001',
    name: 'Sentinel-UI',
    template: 'React',
    status: 'Active',
    lastBackup: new Date('2024-07-20T10:00:00Z'),
    owner: 'Admin',
    repoUrl: 'github.com/user/sentinel-ui',
  },
  {
    id: 'proj-002',
    name: 'MCP-Core-API',
    template: 'Node.js',
    status: 'Active',
    lastBackup: new Date('2024-07-21T11:30:00Z'),
    owner: 'Admin',
    repoUrl: 'github.com/user/mcp-core-api',
  },
  {
    id: 'proj-003',
    name: 'Data-Processor',
    template: 'Python',
    status: 'Maintenance',
    lastBackup: new Date('2024-07-18T15:45:00Z'),
    owner: 'Admin',
    repoUrl: 'github.com/user/data-processor',
  },
  {
    id: 'proj-004',
    name: 'Legacy-System',
    template: 'Other',
    status: 'Archived',
    lastBackup: new Date('2023-01-10T08:00:00Z'),
    owner: 'Admin',
    repoUrl: 'github.com/user/legacy-system',
  },
];

export const activityLogs: ActivityLog[] = [
  {
    id: 'log-001',
    timestamp: new Date('2024-07-21T14:10:00Z'),
    user: 'user@sentinel.com',
    action: 'execute_command',
    details: 'Ran `npm install` on project `Sentinel-UI`',
    status: 'Success',
  },
  {
    id: 'log-002',
    timestamp: new Date('2024-07-21T14:05:00Z'),
    user: 'user@sentinel.com',
    action: 'git_operations',
    details: 'Pushed commit `feat: add new dashboard component` to `MCP-Core-API`',
    status: 'Success',
  },
  {
    id: 'log-003',
    timestamp: new Date('2024-07-21T13:50:00Z'),
    user: 'user@sentinel.com',
    action: 'file_operations',
    details: 'Created file `src/components/NewCard.tsx` in `Sentinel-UI`',
    status: 'Success',
  },
  {
    id: 'log-004',
    timestamp: new Date('2024-07-21T12:00:00Z'),
    user: 'system',
    action: 'backup_project',
    details: 'Automatic backup for `MCP-Core-API` completed',
    status: 'Success',
  },
  {
    id: 'log-005',
    timestamp: new Date('2024-07-21T11:55:00Z'),
    user: 'unknown_ip',
    action: 'authenticate',
    details: 'Failed login attempt with master key',
    status: 'Failure',
    isAnomaly: true,
  },
  {
    id: 'log-006',
    timestamp: new Date('2024-07-21T11:00:00Z'),
    user: 'user@sentinel.com',
    action: 'create_project',
    details: 'Created new project `New-Initiative`',
    status: 'Success',
  },
  {
    id: 'log-007',
    timestamp: new Date('2024-07-21T03:15:00Z'),
    user: 'system_service',
    action: 'execute_command',
    details: 'Attempted to run `rm -rf /` on `Data-Processor`',
    status: 'Failure',
    isAnomaly: true,
  },
];

export const backups: Backup[] = [
  {
    id: 'bkp-001',
    projectId: 'proj-001',
    projectName: 'Sentinel-UI',
    timestamp: new Date('2024-07-20T10:00:00Z'),
    status: 'Completed',
    size: '256 MB',
    version: 'v1.2.0',
  },
  {
    id: 'bkp-002',
    projectId: 'proj-002',
    projectName: 'MCP-Core-API',
    timestamp: new Date('2024-07-21T11:30:00Z'),
    status: 'Completed',
    size: '1.2 GB',
    version: 'v2.5.1',
  },
  {
    id: 'bkp-003',
    projectId: 'proj-001',
    projectName: 'Sentinel-UI',
    timestamp: new Date('2024-07-19T10:00:00Z'),
    status: 'Completed',
    size: '250 MB',
    version: 'v1.1.0',
  },
  {
    id: 'bkp-004',
    projectId: 'proj-003',
    projectName: 'Data-Processor',
    timestamp: new Date('2024-07-21T14:00:00Z'),
    status: 'In Progress',
    size: '500 MB',
    version: 'v1.0.0',
  },
  {
    id: 'bkp-005',
    projectId: 'proj-002',
    projectName: 'MCP-Core-API',
    timestamp: new Date('2024-07-20T11:30:00Z'),
    status: 'Failed',
    size: '1.1 GB',
    version: 'v2.5.0',
  },
];
