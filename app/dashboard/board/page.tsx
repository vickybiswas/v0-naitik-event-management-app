'use client';

import { useState, useMemo } from 'react';
import { useData } from '@/lib/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const statusOrder = ['pending', 'in-progress', 'on-hold', 'completed'];
const statusColors = {
  pending: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  'in-progress': 'bg-blue-500/20 text-blue-700 dark:text-blue-400',
  'on-hold': 'bg-amber-500/20 text-amber-700 dark:text-amber-400',
  completed: 'bg-green-500/20 text-green-700 dark:text-green-400',
};

export default function KanbanBoardPage() {
  const data = useData();
  const tasks = data?.tasks || [];
  const events = data?.events || [];
  const updateTask = data?.updateTask;
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string>('');
  const [remarks, setRemarks] = useState('');

  // Get active events
  const activeEvents = useMemo(() => {
    return events.filter((e) => e.status !== 'completed');
  }, [events]);

  // Set default event on load
  useMemo(() => {
    if (!selectedEventId && activeEvents.length > 0) {
      setSelectedEventId(activeEvents[0].id);
    }
  }, [activeEvents, selectedEventId]);

  // Filter tasks by selected event
  const eventTasks = useMemo(() => {
    return tasks.filter((t) => t.event_id === selectedEventId);
  }, [tasks, selectedEventId]);

  // Group tasks by status
  const tasksByStatus = useMemo(() => {
    return statusOrder.reduce(
      (acc, status) => {
        acc[status] = eventTasks.filter((t) => t.status === status);
        return acc;
      },
      {} as Record<string, typeof eventTasks>
    );
  }, [eventTasks]);

  const selectedTaskData = tasks.find((t) => t.id === selectedTask);

  const handleStatusChange = (newStatus: string) => {
    if (selectedTask) {
      updateTask(selectedTask, {
        status: newStatus as any,
        remarks: remarks || 'Status updated',
      });
      setSelectedTask(null);
      setRemarks('');
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-8 space-y-6 max-w-full">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Task Kanban Board</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-foreground/60">Filter by Event:</span>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-background text-foreground"
            >
              <option value="">All Events</option>
              {activeEvents.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Kanban Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4">
          {statusOrder.map((status) => (
            <div key={status} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-foreground capitalize">{status.replace('_', ' ')}</h2>
                <span className="px-2 py-1 text-xs bg-muted text-foreground/70 rounded">{tasksByStatus[status].length}</span>
              </div>

              <div className="space-y-3 min-h-96 p-4 bg-muted/30 rounded-lg border border-border">
                {tasksByStatus[status].length === 0 ? (
                  <div className="flex items-center justify-center h-32 text-foreground/40">
                    <p className="text-sm">No tasks</p>
                  </div>
                ) : (
                  tasksByStatus[status].map((task) => {
                    const event = events.find((e) => e.id === task.event_id);
                    return (
                      <Card
                        key={task.id}
                        className="cursor-pointer hover:shadow-md transition border-l-4 border-l-primary"
                        onClick={() => setSelectedTask(task.id)}
                      >
                        <CardContent className="p-4 space-y-2">
                          <p className="font-semibold text-foreground text-sm">{task.name}</p>
                          <p className="text-xs text-foreground/60">{event?.name || 'Unknown Event'}</p>
                          <div className="flex items-center justify-between pt-2">
                            <span
                              className={`px-2 py-0.5 text-xs font-medium rounded capitalize ${statusColors[status as keyof typeof statusColors]}`}
                            >
                              {task.status}
                            </span>
                            {task.dependencies.length > 0 && (
                              <span className="text-xs text-foreground/50">Dependencies: {task.dependencies.length}</span>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Task Details Panel */}
        {selectedTask && selectedTaskData && (
          <Card>
            <CardHeader>
              <CardTitle>Task Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-foreground/60">Task Name</p>
                <p className="font-semibold text-foreground">{selectedTaskData.name}</p>
              </div>
              <div>
                <p className="text-sm text-foreground/60">Current Remarks</p>
                <p className="text-foreground">{selectedTaskData.remarks}</p>
              </div>
              <div>
                <label className="text-sm text-foreground/60">Update Remarks</label>
                <input
                  type="text"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Add remarks for status update"
                  className="w-full px-3 py-2 mt-1 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/40"
                />
              </div>
              <div className="space-y-2 pt-4 border-t border-border">
                <p className="text-sm text-foreground/60">Change Status To</p>
                <div className="flex flex-wrap gap-2">
                  {statusOrder
                    .filter((s) => s !== selectedTaskData.status)
                    .map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        onClick={() => handleStatusChange(status)}
                        variant="outline"
                        className="capitalize"
                      >
                        Move to {status.replace('_', ' ')}
                      </Button>
                    ))}
                </div>
              </div>
              <Button onClick={() => setSelectedTask(null)} variant="ghost" className="w-full">
                Close
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
