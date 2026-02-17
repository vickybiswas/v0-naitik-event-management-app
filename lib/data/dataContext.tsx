'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { generateAllMockData } from './simpleGenerator';
import type * as Types from './types';

interface DataContextType {
  users: Types.User[];
  roles: Types.Role[];
  permissions: Types.Permission[];
  events: Types.Event[];
  tasks: Types.Task[];
  workflows: Types.Workflow[];
  audits: Types.Audit[];
  notifications: Types.Notification[];
  loading: boolean;
  updateTask: (id: string, updates: Partial<Types.Task>) => void;
  updateEvent: (id: string, updates: Partial<Types.Event>) => void;
  addAudit: (audit: Types.Audit) => void;
  addNotification: (notification: Types.Notification) => void;
  markNotificationRead: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ReturnType<typeof generateAllMockData> | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize mock data once on mount
  useEffect(() => {
    const mockData = generateAllMockData();
    setData(mockData);
    setLoading(false);
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Types.Task>) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        tasks: prev.tasks.map((task) =>
          task.id === id ? { ...task, ...updates } : task
        ),
      };
    });
  }, []);

  const updateEvent = useCallback((id: string, updates: Partial<Types.Event>) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        events: prev.events.map((event) =>
          event.id === id ? { ...event, ...updates } : event
        ),
      };
    });
  }, []);

  const addAudit = useCallback((audit: Types.Audit) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        audits: [...prev.audits, audit],
      };
    });
  }, []);

  const addNotification = useCallback((notification: Types.Notification) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        notifications: [...prev.notifications, notification],
      };
    });
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        notifications: prev.notifications.map((notif) =>
          notif.id === id ? { ...notif, read: true } : notif
        ),
      };
    });
  }, []);

  if (!data) {
    return <>{children}</>;
  }

  return (
    <DataContext.Provider
      value={{
        users: data.users,
        roles: data.roles,
        permissions: data.permissions,
        events: data.events,
        tasks: data.tasks,
        workflows: data.workflows,
        audits: data.audits,
        notifications: data.notifications,
        loading,
        updateTask,
        updateEvent,
        addAudit,
        addNotification,
        markNotificationRead,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}
