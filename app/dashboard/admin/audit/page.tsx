'use client';

import { useMemo } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import { useDataStore } from '@/lib/data/dataStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Activity } from 'lucide-react';

export default function AuditTrailPage() {
  const { user } = useAuth();
  const audit = useDataStore((state) => state.audit);
  const tasks = useDataStore((state) => state.tasks);
  const users = useDataStore((state) => state.users);

  // Check admin access
  const userRole = useDataStore((state) => (user ? state.getUserRole(user.id) : null));

  if (userRole?.access_level !== 'global') {
    return (
      <div className="flex-1 overflow-auto bg-background p-8">
        <div className="flex items-center gap-4 p-6 bg-destructive/10 border border-destructive/30 rounded-lg">
          <AlertCircle className="w-6 h-6 text-destructive" />
          <div>
            <h2 className="font-semibold text-foreground">Access Denied</h2>
            <p className="text-sm text-foreground/70">You do not have permission to access this page.</p>
          </div>
        </div>
      </div>
    );
  }

  // Sort audit entries by timestamp (newest first)
  const sortedAudit = useMemo(() => {
    return [...audit].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [audit]);

  const getActionColor = (action: string) => {
    switch (action) {
      case 'created':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'status_changed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'assigned':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'comment_added':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'deleted':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Audit Trail</h1>
          <p className="text-foreground/60">Complete activity log of all system changes and actions.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
              <Activity className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{audit.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Logged activities</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium">Status Changes</CardTitle>
              <Activity className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{audit.filter((a) => a.action === 'status_changed').length}</div>
              <p className="text-xs text-muted-foreground mt-1">Status updates</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium">Assignments</CardTitle>
              <Activity className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{audit.filter((a) => a.action === 'assigned').length}</div>
              <p className="text-xs text-muted-foreground mt-1">Task assignments</p>
            </CardContent>
          </Card>
        </div>

        {/* Audit Entries Table */}
        <Card>
          <CardHeader>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>Immutable record of all system actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-4 font-semibold text-foreground">Timestamp</th>
                    <th className="text-left py-2 px-4 font-semibold text-foreground">Action</th>
                    <th className="text-left py-2 px-4 font-semibold text-foreground">Task</th>
                    <th className="text-left py-2 px-4 font-semibold text-foreground">User</th>
                    <th className="text-left py-2 px-4 font-semibold text-foreground">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedAudit.map((entry) => {
                    const task = tasks.find((t) => t.id === entry.task_id);
                    const auditUser = users.find((u) => u.id === entry.user_id);

                    return (
                      <tr key={entry.id} className="border-b border-border hover:bg-background/50 transition">
                        <td className="py-3 px-4 text-foreground/60 text-xs whitespace-nowrap">
                          {new Date(entry.timestamp).toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold capitalize ${getActionColor(entry.action)}`}>
                            {entry.action.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-foreground font-semibold">
                          {task?.name || entry.task_id}
                        </td>
                        <td className="py-3 px-4 text-foreground/70">
                          {auditUser?.name || entry.user_id}
                        </td>
                        <td className="py-3 px-4 text-foreground/60">
                          {entry.action === 'status_changed' && (
                            <span>
                              {entry.old_value} → {entry.new_value}
                            </span>
                          )}
                          {entry.action === 'assigned' && <span>Assigned to {entry.new_value}</span>}
                          {entry.remarks && <div className="text-xs mt-1">{entry.remarks}</div>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
