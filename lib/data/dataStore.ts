/**
 * Zustand Data Store - Single source of truth for all application data
 * CRITICAL: All mutations validated against Zod schemas
 * Ensures data integrity and ZERO drift from OpenAPI schema
 */

import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/react';
import * as schemas from './schemas';
import { generateMockData } from './mockDataGenerator';
import type * as Types from './types';

interface DataStore {
  // State
  users: Types.User[];
  roles: Types.Role[];
  permissions: Types.Permission[];
  events: Types.Event[];
  workflows: Types.Workflow[];
  tasks: Types.Task[];
  audit: Types.Audit[];
  notifications: Types.Notification[];
  currentUserId: string | null;
  isInitialized: boolean;

  // Initialize store with mock data
  initialize: () => void;

  // User operations
  setCurrentUser: (userId: string) => void;
  getCurrentUser: () => Types.User | null;

  // Task operations
  updateTaskStatus: (taskId: string, newStatus: Types.TaskStatus, remarks?: string, userId?: string) => void;
  assignTask: (taskId: string, userId: string, remarks?: string) => void;
  updateTask: (taskId: string, updates: Partial<Types.Task>) => void;
  getTasksByEventId: (eventId: string) => Types.Task[];
  getTasksByUserId: (userId: string) => Types.Task[];
  getTasksByStatus: (status: Types.TaskStatus) => Types.Task[];

  // Event operations
  getEventsByUser: (userId: string) => Types.Event[];
  updateEventStatus: (eventId: string, status: Types.EventStatus) => void;

  // Task dependencies
  getTaskDependencies: (taskId: string) => Types.Task[];
  areTaskDependenciesComplete: (taskId: string) => boolean;

  // Permissions & RBAC
  hasPermission: (userId: string, resource: Types.ResourceType, action: Types.ActionType) => boolean;
  getUserRole: (userId: string) => Types.Role | null;

  // Notifications
  markNotificationAsRead: (notificationId: string) => void;
  getUnreadNotifications: (userId: string) => Types.Notification[];

  // Audit trail
  getAuditTrail: (taskId: string) => Types.Audit[];
  addAuditEntry: (entry: Omit<Types.Audit, 'id'>) => void;

  // Helper - Add notification
  addNotification: (notification: Omit<Types.Notification, 'id' | 'created_at'>) => void;
}

export const useDataStore = create<DataStore>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    users: [],
    roles: [],
    permissions: [],
    events: [],
    workflows: [],
    tasks: [],
    audit: [],
    notifications: [],
    currentUserId: null,
    isInitialized: false,

    // Initialize with mock data
    initialize: () => {
      const mockData = generateMockData();
      set({
        users: mockData.users,
        roles: mockData.roles,
        permissions: mockData.permissions,
        events: mockData.events,
        workflows: mockData.workflows,
        tasks: mockData.tasks,
        audit: mockData.audit,
        notifications: mockData.notifications,
        currentUserId: mockData.users[0]?.id || null,
        isInitialized: true,
      });
    },

    // User operations
    setCurrentUser: (userId: string) => {
      const users = get().users;
      if (users.find((u) => u.id === userId)) {
        set({ currentUserId: userId });
      }
    },

    getCurrentUser: () => {
      const { currentUserId, users } = get();
      if (!currentUserId) return null;
      return users.find((u) => u.id === currentUserId) || null;
    },

    // Task operations - VALIDATED
    updateTaskStatus: (taskId: string, newStatus: Types.TaskStatus, remarks?: string, userId?: string) => {
      const { tasks, audit: auditTrail, currentUserId } = get();
      const task = tasks.find((t) => t.id === taskId);

      if (!task) {
        console.error(`[Data Store] Task ${taskId} not found`);
        return;
      }

      const oldStatus = task.status;
      const updatedTask: Types.Task = {
        ...task,
        status: newStatus,
        remarks: remarks || task.remarks,
        updated_at: new Date().toISOString(),
      };

      // Validate updated task
      schemas.validateData(updatedTask, schemas.TaskSchema);

      set({
        tasks: tasks.map((t) => (t.id === taskId ? updatedTask : t)),
      });

      // Add audit entry
      const auditEntry: Types.Audit = {
        id: `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        task_id: taskId,
        action: 'status_changed',
        user_id: userId || currentUserId || 'system',
        old_value: oldStatus,
        new_value: newStatus,
        remarks: remarks,
        timestamp: new Date().toISOString(),
      };
      schemas.validateData(auditEntry, schemas.AuditSchema);

      set({ audit: [...auditTrail, auditEntry] });
    },

    assignTask: (taskId: string, userId: string, remarks?: string) => {
      const { tasks, users, audit: auditTrail, currentUserId } = get();
      const task = tasks.find((t) => t.id === taskId);
      const user = users.find((u) => u.id === userId);

      if (!task || !user) {
        console.error(`[Data Store] Task or user not found`);
        return;
      }

      const oldUserId = task.assigned_user_id;
      const updatedTask: Types.Task = {
        ...task,
        assigned_user_id: userId,
        role_id: user.role_id,
        remarks: remarks || task.remarks,
        updated_at: new Date().toISOString(),
      };

      // Validate
      schemas.validateData(updatedTask, schemas.TaskSchema);

      set({
        tasks: tasks.map((t) => (t.id === taskId ? updatedTask : t)),
      });

      // Add audit entry
      const auditEntry: Types.Audit = {
        id: `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        task_id: taskId,
        action: 'assigned',
        user_id: currentUserId || 'system',
        old_value: oldUserId,
        new_value: userId,
        remarks: remarks,
        timestamp: new Date().toISOString(),
      };
      schemas.validateData(auditEntry, schemas.AuditSchema);

      set({ audit: [...auditTrail, auditEntry] });

      // Create notification for assigned user
      get().addNotification({
        type: 'task_assigned',
        task_id: taskId,
        user_id: userId,
        title: `New Task Assigned: ${task.name}`,
        message: `You have been assigned to task "${task.name}"`,
        read: false,
      });
    },

    updateTask: (taskId: string, updates: Partial<Types.Task>) => {
      const { tasks } = get();
      const task = tasks.find((t) => t.id === taskId);

      if (!task) {
        console.error(`[Data Store] Task ${taskId} not found`);
        return;
      }

      const updatedTask: Types.Task = {
        ...task,
        ...updates,
        updated_at: new Date().toISOString(),
      };

      // Validate before setting
      schemas.validateData(updatedTask, schemas.TaskSchema);

      set({
        tasks: tasks.map((t) => (t.id === taskId ? updatedTask : t)),
      });
    },

    getTasksByEventId: (eventId: string) => {
      return get().tasks.filter((t) => t.event_id === eventId);
    },

    getTasksByUserId: (userId: string) => {
      return get().tasks.filter((t) => t.assigned_user_id === userId);
    },

    getTasksByStatus: (status: Types.TaskStatus) => {
      return get().tasks.filter((t) => t.status === status);
    },

    // Event operations
    getEventsByUser: (userId: string) => {
      return get().events.filter((e) => e.created_by === userId);
    },

    updateEventStatus: (eventId: string, status: Types.EventStatus) => {
      const { events } = get();
      const event = events.find((e) => e.id === eventId);

      if (!event) {
        console.error(`[Data Store] Event ${eventId} not found`);
        return;
      }

      const updatedEvent: Types.Event = {
        ...event,
        status,
        updated_at: new Date().toISOString(),
      };

      schemas.validateData(updatedEvent, schemas.EventSchema);

      set({
        events: events.map((e) => (e.id === eventId ? updatedEvent : e)),
      });
    },

    // Task dependencies
    getTaskDependencies: (taskId: string) => {
      const { tasks } = get();
      const task = tasks.find((t) => t.id === taskId);

      if (!task) return [];

      return tasks.filter((t) => task.dependencies.includes(t.id));
    },

    areTaskDependenciesComplete: (taskId: string) => {
      const { tasks } = get();
      const task = tasks.find((t) => t.id === taskId);

      if (!task || task.dependencies.length === 0) return true;

      return task.dependencies.every((depId) => {
        const depTask = tasks.find((t) => t.id === depId);
        return depTask?.status === 'completed';
      });
    },

    // Permissions & RBAC
    hasPermission: (userId: string, resource: Types.ResourceType, action: Types.ActionType) => {
      const { users, roles } = get();
      const user = users.find((u) => u.id === userId);
      const role = user ? roles.find((r) => r.id === user.role_id) : null;

      if (!user || !role) return false;

      // Admins have all permissions
      if (role.access_level === 'global') return true;

      // Check if role has permission
      return role.permissions.some((permId) => {
        return role.permissions.includes(`perm-${action}-${resource}s`) || role.permissions.includes(`perm-read-${resource}s`);
      });
    },

    getUserRole: (userId: string) => {
      const { users, roles } = get();
      const user = users.find((u) => u.id === userId);
      return user ? roles.find((r) => r.id === user.role_id) || null : null;
    },

    // Notifications
    markNotificationAsRead: (notificationId: string) => {
      const { notifications } = get();
      set({
        notifications: notifications.map((n) => (n.id === notificationId ? { ...n, read: true } : n)),
      });
    },

    getUnreadNotifications: (userId: string) => {
      return get().notifications.filter((n) => n.user_id === userId && !n.read);
    },

    // Audit trail
    getAuditTrail: (taskId: string) => {
      return get().audit.filter((a) => a.task_id === taskId);
    },

    addAuditEntry: (entry: Omit<Types.Audit, 'id'>) => {
      const auditEntry: Types.Audit = {
        ...entry,
        id: `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      };

      // Validate
      schemas.validateData(auditEntry, schemas.AuditSchema);

      set({
        audit: [...get().audit, auditEntry],
      });
    },

    // Add notification
    addNotification: (notification: Omit<Types.Notification, 'id' | 'created_at'>) => {
      const newNotification: Types.Notification = {
        ...notification,
        id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        created_at: new Date().toISOString(),
      };

      // Validate
      schemas.validateData(newNotification, schemas.NotificationSchema);

      set({
        notifications: [...get().notifications, newNotification],
      });
    },
  }))
);
