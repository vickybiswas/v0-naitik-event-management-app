/**
 * Mock Data Generator - Deterministic Faker-based data generation
 * CRITICAL: All generated data strictly matches OpenAPI schema
 * Seeded generation ensures consistency across sessions
 */

import { faker } from '@faker-js/faker';
import * as schemas from './schemas';
import type { User, Role, Permission, Event, Workflow, Task, Audit, Notification, DAGDefinition } from './types';

// Seed Faker for deterministic generation
faker.seed(12345);

// Fixed roles from PRD
const ROLE_DEFINITIONS: Role[] = [
  {
    id: 'role-event-manager',
    name: 'Event Manager',
    access_level: 'event',
    permissions: ['perm-create-tasks', 'perm-edit-tasks', 'perm-delete-tasks', 'perm-view-audit', 'perm-manage-roles'],
  },
  {
    id: 'role-coordinator',
    name: 'Event Coordinator',
    access_level: 'event',
    permissions: ['perm-create-tasks', 'perm-edit-tasks', 'perm-view-audit'],
  },
  {
    id: 'role-executor',
    name: 'Task Executor',
    access_level: 'event',
    permissions: ['perm-read-tasks', 'perm-edit-tasks', 'perm-view-audit'],
  },
  {
    id: 'role-admin',
    name: 'Administrator',
    access_level: 'global',
    permissions: [
      'perm-create-tasks',
      'perm-edit-tasks',
      'perm-delete-tasks',
      'perm-create-workflows',
      'perm-edit-workflows',
      'perm-delete-workflows',
      'perm-manage-roles',
      'perm-manage-users',
      'perm-view-audit',
      'perm-view-all-events',
    ],
  },
  {
    id: 'role-viewer',
    name: 'Viewer',
    access_level: 'view-only',
    permissions: ['perm-read-tasks', 'perm-view-audit'],
  },
];

// Fixed permissions from PRD
const PERMISSION_DEFINITIONS: Permission[] = [
  { id: 'perm-create-tasks', resource: 'task', action: 'create' },
  { id: 'perm-read-tasks', resource: 'task', action: 'read' },
  { id: 'perm-edit-tasks', resource: 'task', action: 'update' },
  { id: 'perm-delete-tasks', resource: 'task', action: 'delete' },
  { id: 'perm-create-workflows', resource: 'workflow', action: 'create' },
  { id: 'perm-edit-workflows', resource: 'workflow', action: 'update' },
  { id: 'perm-delete-workflows', resource: 'workflow', action: 'delete' },
  { id: 'perm-manage-roles', resource: 'role', action: 'update' },
  { id: 'perm-manage-users', resource: 'role', action: 'create' },
  { id: 'perm-view-audit', resource: 'audit', action: 'read' },
  { id: 'perm-view-all-events', resource: 'event', action: 'read' },
];

export function generateUsers(count: number = 5): User[] {
  const users: User[] = [];

  // Fixed demo users matching PRD roles
  const demoUsers = [
    { email: 'alice@naitik.com', name: 'Alice Johnson', role: 'role-event-manager' },
    { email: 'bob@naitik.com', name: 'Bob Smith', role: 'role-coordinator' },
    { email: 'charlie@naitik.com', name: 'Charlie Brown', role: 'role-executor' },
    { email: 'diana@naitik.com', name: 'Diana Prince', role: 'role-admin' },
    { email: 'evan@naitik.com', name: 'Evan Davis', role: 'role-viewer' },
  ];

  for (let i = 0; i < Math.min(count, demoUsers.length); i++) {
    const user: User = {
      id: `user-${String(i + 1).padStart(3, '0')}`,
      email: demoUsers[i].email,
      name: demoUsers[i].name,
      role_id: demoUsers[i].role,
      created_at: faker.date.past().toISOString(),
    };
    users.push(schemas.validateData(user, schemas.UserSchema));
  }

  return users;
}

export function generateRoles(): Role[] {
  return ROLE_DEFINITIONS.map((role) => schemas.validateData(role, schemas.RoleSchema));
}

export function generatePermissions(): Permission[] {
  return PERMISSION_DEFINITIONS.map((perm) => schemas.validateData(perm, schemas.PermissionSchema));
}

export function generateDAGDefinition(): DAGDefinition {
  // Standard conference event workflow
  const nodes = [
    { id: 'node-1', task_name: 'Venue Selection & Booking' },
    { id: 'node-2', task_name: 'Catering Arrangements' },
    { id: 'node-3', task_name: 'AV & Technical Setup' },
    { id: 'node-4', task_name: 'Speaker Confirmations' },
    { id: 'node-5', task_name: 'Marketing & Promotion' },
    { id: 'node-6', task_name: 'Registration Setup' },
    { id: 'node-7', task_name: 'Event Day Coordination' },
    { id: 'node-8', task_name: 'Post-Event Analysis' },
  ];

  const edges = [
    { from: 'node-1', to: 'node-2' },
    { from: 'node-1', to: 'node-3' },
    { from: 'node-1', to: 'node-6' },
    { from: 'node-4', to: 'node-5' },
    { from: 'node-5', to: 'node-6' },
    { from: 'node-2', to: 'node-7' },
    { from: 'node-3', to: 'node-7' },
    { from: 'node-6', to: 'node-7' },
    { from: 'node-7', to: 'node-8' },
  ];

  const dag = { nodes, edges };
  return schemas.validateData(dag, schemas.DAGDefinitionSchema);
}

export function generateWorkflows(count: number = 2): Workflow[] {
  const workflows: Workflow[] = [];
  const users = generateUsers();

  for (let i = 0; i < count; i++) {
    const workflow: Workflow = {
      id: `workflow-${String(i + 1).padStart(3, '0')}`,
      name: i === 0 ? 'Conference Event Workflow' : `Custom Workflow ${i}`,
      template_id: i === 0 ? 'template-conference' : undefined,
      is_template: i === 0,
      dag_definition: generateDAGDefinition(),
      created_by: users[0].id,
      created_at: faker.date.past().toISOString(),
    };
    workflows.push(schemas.validateData(workflow, schemas.WorkflowSchema));
  }

  return workflows;
}

export function generateEvents(count: number = 3): Event[] {
  const events: Event[] = [];
  const users = generateUsers();
  const workflows = generateWorkflows();

  const eventNames = ['Annual Tech Summit 2024', 'Product Launch Webinar', 'Team Building Retreat', 'Industry Conference'];

  for (let i = 0; i < Math.min(count, eventNames.length); i++) {
    const statuses: Array<Event['status']> = ['planning', 'in-progress', 'completed', 'cancelled'];
    const event: Event = {
      id: `event-${String(i + 1).padStart(3, '0')}`,
      name: eventNames[i],
      description: `${eventNames[i]} - A comprehensive event showcasing latest innovations`,
      status: statuses[i % statuses.length],
      workflow_id: workflows[0].id,
      created_by: users[0].id,
      created_at: faker.date.past({ years: 1 }).toISOString(),
      updated_at: faker.date.recent().toISOString(),
    };
    events.push(schemas.validateData(event, schemas.EventSchema));
  }

  return events;
}

export function generateTasks(events: Event[], users: User[]): Task[] {
  const tasks: Task[] = [];
  const statuses: Task['status'][] = ['pending', 'in-progress', 'on-hold', 'completed', 'cancelled'];
  const priorities: Task['priority'][] = ['low', 'medium', 'high', 'critical'];

  const taskNames = [
    'Book Venue',
    'Arrange Catering',
    'Set Up AV Equipment',
    'Confirm Speakers',
    'Marketing Campaign',
    'Create Registration Portal',
    'Event Day Coordination',
    'Post-Event Feedback',
  ];

  let taskId = 0;
  for (const event of events) {
    for (let i = 0; i < taskNames.length; i++) {
      taskId++;
      const task: Task = {
        id: `task-${String(taskId).padStart(4, '0')}`,
        event_id: event.id,
        name: taskNames[i],
        description: `Task: ${taskNames[i]} for event ${event.name}`,
        status: statuses[taskId % statuses.length],
        assigned_user_id: users[taskId % users.length].id,
        role_id: users[taskId % users.length].role_id,
        priority: priorities[taskId % priorities.length],
        dependencies: taskId > 1 ? [`task-${String(taskId - 1).padStart(4, '0')}`] : [],
        remarks: taskId % 3 === 0 ? `Working on ${taskNames[i]}` : undefined,
        created_at: faker.date.past({ days: 30 }).toISOString(),
        updated_at: faker.date.recent().toISOString(),
      };
      tasks.push(schemas.validateData(task, schemas.TaskSchema));
    }
  }

  return tasks;
}

export function generateAuditTrail(tasks: Task[], users: User[]): Audit[] {
  const audit: Audit[] = [];
  const actions: Audit['action'][] = ['created', 'status_changed', 'assigned', 'comment_added', 'deleted'];

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const action: Audit = {
      id: `audit-${String(i + 1).padStart(5, '0')}`,
      task_id: task.id,
      action: actions[i % actions.length],
      user_id: users[i % users.length].id,
      old_value: i % 2 === 0 ? 'pending' : undefined,
      new_value: i % 2 === 0 ? 'in-progress' : undefined,
      remarks: `${actions[i % actions.length]} action on task ${task.name}`,
      timestamp: faker.date.recent().toISOString(),
    };
    audit.push(schemas.validateData(action, schemas.AuditSchema));
  }

  return audit;
}

export function generateNotifications(tasks: Task[], users: User[], count: number = 8): Notification[] {
  const notifications: Notification[] = [];
  const types: Notification['type'][] = ['task_assigned', 'task_completed', 'status_changed', 'dependency_ready', 'urgent_update'];

  for (let i = 0; i < count; i++) {
    const task = tasks[i % tasks.length];
    const type = types[i % types.length];
    const user = users[i % users.length];

    const notification: Notification = {
      id: `notif-${String(i + 1).padStart(4, '0')}`,
      type,
      task_id: task.id,
      user_id: user.id,
      title: `${type.replace(/_/g, ' ')} - ${task.name}`,
      message: `Task "${task.name}" ${type === 'task_assigned' ? 'has been assigned to you' : type === 'task_completed' ? 'has been completed' : 'status has changed'}`,
      read: i % 3 !== 0,
      created_at: faker.date.recent().toISOString(),
    };
    notifications.push(schemas.validateData(notification, schemas.NotificationSchema));
  }

  return notifications;
}

/**
 * Generate complete mock dataset
 * All data is validated against Zod schemas before returning
 */
export function generateMockData() {
  const users = generateUsers();
  const roles = generateRoles();
  const permissions = generatePermissions();
  const events = generateEvents();
  const workflows = generateWorkflows();
  const tasks = generateTasks(events, users);
  const audit = generateAuditTrail(tasks, users);
  const notifications = generateNotifications(tasks, users);

  return {
    users,
    roles,
    permissions,
    events,
    workflows,
    tasks,
    audit,
    notifications,
  };
}
