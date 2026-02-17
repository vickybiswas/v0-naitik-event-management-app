'use client';

import { useMemo } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import { useDataStore } from '@/lib/data/dataStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const tasks = useDataStore((state) => state.tasks);
  const events = useDataStore((state) => state.events);

  // Calculate stats for current user
  const stats = useMemo(() => {
    if (!user) return { total: 0, inProgress: 0, completed: 0, pending: 0 };

    const userTasks = tasks.filter((t) => t.assigned_user_id === user.id);
    return {
      total: userTasks.length,
      inProgress: userTasks.filter((t) => t.status === 'in-progress').length,
      completed: userTasks.filter((t) => t.status === 'completed').length,
      pending: userTasks.filter((t) => t.status === 'pending').length,
    };
  }, [user, tasks]);

  // Recent tasks
  const recentTasks = useMemo(() => {
    if (!user) return [];
    return tasks
      .filter((t) => t.assigned_user_id === user.id)
      .sort((a, b) => new Date(b.updated_at || b.created_at).getTime() - new Date(a.updated_at || a.created_at).getTime())
      .slice(0, 5);
  }, [user, tasks]);

  // Active events
  const activeEvents = useMemo(() => {
    return events.filter((e) => e.status !== 'completed' && e.status !== 'cancelled').slice(0, 5);
  }, [events]);

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-8 space-y-8 max-w-7xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome, {user?.name}!</h1>
          <p className="text-foreground/60 mt-2">Here's an overview of your tasks and events.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">Assigned to you</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Clock className="w-4 h-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.inProgress}</div>
              <p className="text-xs text-muted-foreground mt-1">Currently working</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle2 className="w-4 h-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completed}</div>
              <p className="text-xs text-muted-foreground mt-1">Finished tasks</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <AlertCircle className="w-4 h-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pending}</div>
              <p className="text-xs text-muted-foreground mt-1">To be started</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Tasks & Active Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Tasks</CardTitle>
              <CardDescription>Your latest assigned tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTasks.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No tasks assigned yet</p>
                ) : (
                  recentTasks.map((task) => (
                    <div key={task.id} className="flex items-start justify-between p-3 bg-background rounded-lg border border-border hover:border-primary/50 transition">
                      <div className="space-y-1 flex-1">
                        <p className="font-semibold text-sm text-foreground">{task.name}</p>
                        <p className="text-xs text-foreground/60">{task.description}</p>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          task.status === 'completed'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : task.status === 'in-progress'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                              : task.status === 'pending'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                                : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Active Events */}
          <Card>
            <CardHeader>
              <CardTitle>Active Events</CardTitle>
              <CardDescription>Events currently in progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeEvents.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No active events</p>
                ) : (
                  activeEvents.map((event) => (
                    <div key={event.id} className="flex items-start justify-between p-3 bg-background rounded-lg border border-border hover:border-primary/50 transition">
                      <div className="space-y-1 flex-1">
                        <p className="font-semibold text-sm text-foreground">{event.name}</p>
                        <p className="text-xs text-foreground/60">{event.description}</p>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          event.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                            : event.status === 'planning'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                        }`}
                      >
                        {event.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
