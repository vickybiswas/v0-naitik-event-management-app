/**
 * Simple built-in mock data generator (no external dependencies)
 * Generates deterministic, schema-compliant data using Math.random() with seeding
 */

import type * as Types from './types';

// Simple seeded random for deterministic generation
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  choice<T>(arr: T[]): T {
    return arr[this.nextInt(0, arr.length - 1)];
  }
}

const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Evan', 'Fiona', 'George', 'Hannah', 'Isaac', 'Julia'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
const eventTypes = ['Conference', 'Meeting', 'Workshop', 'Training', 'Summit', 'Webinar'];
const taskStatuses = ['pending', 'in_progress', 'completed', 'blocked'];
const accessLevels = ['global', 'event', 'task'];
const roles_list = ['Event Manager', 'Coordinator', 'Executor', 'Admin', 'Viewer'];

function generateId(prefix: string, index: number): string {
  return `${prefix}-${String(index).padStart(4, '0')}`;
}

function generateEmail(firstName: string, lastName: string): string {
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}@naitik.com`;
}

function generateTimestamp(daysBack: number = 30): string {
  const now = new Date();
  const date = new Date(now.getTime() - Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return date.toISOString();
}

export function generateUsers(): Types.User[] {
  return [
    {
      id: 'user-0001',
      email: 'alice@naitik.com',
      name: 'Alice Johnson',
      access_level: 'global',
      created_at: '2024-01-01T00:00:00Z',
    },
    {
      id: 'user-0002',
      email: 'bob@naitik.com',
      name: 'Bob Smith',
      access_level: 'global',
      created_at: '2024-01-02T00:00:00Z',
    },
    {
      id: 'user-0003',
      email: 'charlie@naitik.com',
      name: 'Charlie Brown',
      access_level: 'event',
      created_at: '2024-01-03T00:00:00Z',
    },
    {
      id: 'user-0004',
      email: 'diana@naitik.com',
      name: 'Diana Prince',
      access_level: 'global',
      created_at: '2024-01-04T00:00:00Z',
    },
    {
      id: 'user-0005',
      email: 'evan@naitik.com',
      name: 'Evan Davis',
      access_level: 'task',
      created_at: '2024-01-05T00:00:00Z',
    },
  ];
}

export function generatePermissions(): Types.Permission[] {
  return [
    { id: 'perm-0001', resource: 'event', action: 'create' },
    { id: 'perm-0002', resource: 'event', action: 'read' },
    { id: 'perm-0003', resource: 'event', action: 'update' },
    { id: 'perm-0004', resource: 'event', action: 'delete' },
    { id: 'perm-0005', resource: 'task', action: 'create' },
    { id: 'perm-0006', resource: 'task', action: 'read' },
    { id: 'perm-0007', resource: 'task', action: 'update' },
    { id: 'perm-0008', resource: 'task', action: 'delete' },
    { id: 'perm-0009', resource: 'workflow', action: 'create' },
    { id: 'perm-0010', resource: 'workflow', action: 'read' },
    { id: 'perm-0011', resource: 'audit', action: 'read' },
  ];
}

export function generateRoles(): Types.Role[] {
  return [
    {
      id: 'role-0001',
      name: 'Admin',
      access_level: 'global',
      permissions: ['perm-0001', 'perm-0002', 'perm-0003', 'perm-0004', 'perm-0005', 'perm-0006', 'perm-0007', 'perm-0008', 'perm-0009', 'perm-0010', 'perm-0011'],
    },
    {
      id: 'role-0002',
      name: 'Event Manager',
      access_level: 'global',
      permissions: ['perm-0002', 'perm-0003', 'perm-0006', 'perm-0007', 'perm-0010', 'perm-0011'],
    },
    {
      id: 'role-0003',
      name: 'Coordinator',
      access_level: 'event',
      permissions: ['perm-0002', 'perm-0005', 'perm-0006', 'perm-0007', 'perm-0010'],
    },
    {
      id: 'role-0004',
      name: 'Executor',
      access_level: 'task',
      permissions: ['perm-0002', 'perm-0006', 'perm-0007'],
    },
    {
      id: 'role-0005',
      name: 'Viewer',
      access_level: 'global',
      permissions: ['perm-0002', 'perm-0006', 'perm-0010'],
    },
  ];
}

export function generateWorkflows(): Types.Workflow[] {
  return [
    {
      id: 'wf-0001',
      name: 'Standard Event Workflow',
      template_id: 'wf-template-0001',
      dag_definition: {
        nodes: [
          { id: 'setup', name: 'Setup', type: 'task' },
          { id: 'execute', name: 'Execute', type: 'task' },
          { id: 'review', name: 'Review', type: 'task' },
        ],
        edges: [
          { from: 'setup', to: 'execute' },
          { from: 'execute', to: 'review' },
        ],
      },
      is_template: true,
      created_by: 'user-0001',
      created_at: '2024-01-01T00:00:00Z',
    },
    {
      id: 'wf-0002',
      name: 'Quick Workflow',
      template_id: 'wf-template-0002',
      dag_definition: {
        nodes: [
          { id: 'task1', name: 'Task 1', type: 'task' },
          { id: 'task2', name: 'Task 2', type: 'task' },
        ],
        edges: [{ from: 'task1', to: 'task2' }],
      },
      is_template: true,
      created_by: 'user-0001',
      created_at: '2024-01-02T00:00:00Z',
    },
  ];
}

export function generateEvents(): Types.Event[] {
  return [
    {
      id: 'event-0001',
      name: 'Annual Conference 2024',
      type: 'Conference',
      workflow_id: 'wf-0001',
      status: 'in_progress',
      created_by: 'user-0001',
      created_at: '2024-01-10T00:00:00Z',
    },
    {
      id: 'event-0002',
      name: 'Q1 Planning Meeting',
      type: 'Meeting',
      workflow_id: 'wf-0002',
      status: 'pending',
      created_by: 'user-0002',
      created_at: '2024-01-15T00:00:00Z',
    },
    {
      id: 'event-0003',
      name: 'Technical Workshop',
      type: 'Workshop',
      workflow_id: 'wf-0001',
      status: 'completed',
      created_by: 'user-0001',
      created_at: '2023-12-20T00:00:00Z',
    },
  ];
}

export function generateTasks(events: Types.Event[], users: Types.User[]): Types.Task[] {
  const tasks: Types.Task[] = [];
  const taskNames = ['Setup Infrastructure', 'Configure Settings', 'Run Tests', 'Deploy System', 'Document Changes', 'Review Code'];

  let id = 1;
  for (const event of events) {
    const rng = new SeededRandom(parseInt(event.id.replace('event-', '')) * 1000);

    for (let i = 0; i < 3; i++) {
      const taskId = generateId('task', id++);
      const assignedUser = rng.choice(users);

      tasks.push({
        id: taskId,
        event_id: event.id,
        name: rng.choice(taskNames),
        status: rng.choice(taskStatuses),
        assigned_user_id: assignedUser.id,
        role_id: 'role-0002',
        dependencies: i === 0 ? [] : [tasks[tasks.length - 1].id],
        remarks: 'Task initialized',
        created_at: event.created_at,
      });
    }
  }

  return tasks;
}

export function generateAudits(tasks: Types.Task[], users: Types.User[]): Types.Audit[] {
  const audits: Types.Audit[] = [];

  for (let i = 0; i < Math.min(tasks.length * 2, 20); i++) {
    const task = tasks[i % tasks.length];
    const user = users[i % users.length];

    audits.push({
      id: generateId('audit', i + 1),
      task_id: task.id,
      action: `status_update_to_${task.status}`,
      user_id: user.id,
      timestamp: new Date(new Date(task.created_at).getTime() + i * 60000).toISOString(),
      remarks: `Task ${task.id} updated by ${user.name}`,
    });
  }

  return audits;
}

export function generateNotifications(users: Types.User[], tasks: Types.Task[]): Types.Notification[] {
  const notifications: Types.Notification[] = [];

  for (let i = 0; i < Math.min(users.length * 3, 15); i++) {
    const user = users[i % users.length];
    const task = tasks[i % tasks.length];

    notifications.push({
      id: generateId('notif', i + 1),
      type: 'task_assigned',
      task_id: task.id,
      user_id: user.id,
      read: i % 2 === 0,
      created_at: new Date(new Date().getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    });
  }

  return notifications;
}

export function generateAllMockData() {
  const users = generateUsers();
  const permissions = generatePermissions();
  const roles = generateRoles();
  const workflows = generateWorkflows();
  const events = generateEvents();
  const tasks = generateTasks(events, users);
  const audits = generateAudits(tasks, users);
  const notifications = generateNotifications(users, tasks);

  return {
    users,
    permissions,
    roles,
    workflows,
    events,
    tasks,
    audits,
    notifications,
  };
}
