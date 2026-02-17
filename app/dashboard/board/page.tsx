'use client';

import { useMemo, useState } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import { useDataStore } from '@/lib/data/dataStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TaskCard } from '@/components/kanban/TaskCard';
import { TaskDialog } from '@/components/kanban/TaskDialog';
import type { Task, TaskStatus } from '@/lib/data/types';

const TASK_STATUSES: TaskStatus[] = ['pending', 'in-progress', 'on-hold', 'completed'];

export default function KanbanBoardPage() {
  const { user } = useAuth();
  const tasks = useDataStore((state) => state.tasks);
  const events = useDataStore((state) => state.events);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>('');

  // Get active events
  const activeEvents = useMemo(() => {
    return events.filter((e) => e.status !== 'completed' && e.status !== 'cancelled');
  }, [events]);

  // Set default event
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
    return TASK_STATUSES.reduce(
      (acc, status) => {
        acc[status] = eventTasks.filter((t) => t.status === status);
        return acc;
      },
      {} as Record<TaskStatus, Task[]>
    );
  }, [eventTasks]);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setShowDialog(true);
  };

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-8 space-y-6 max-w-full">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Kanban Board</h1>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-foreground/60">Event:</span>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-background text-foreground hover:border-primary/50 transition"
            >
              {activeEvents.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-max">
            {TASK_STATUSES.map((status) => (
              <div key={status} className="w-80 space-y-4">
                {/* Column Header */}
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-foreground capitalize">{status.replace('-', ' ')}</h2>
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                    {tasksByStatus[status].length}
                  </span>
                </div>

                {/* Tasks Container */}
                <div className="bg-muted/30 rounded-lg p-4 min-h-96 space-y-3 border border-border">
                  {tasksByStatus[status].length === 0 ? (
                    <p className="text-xs text-muted-foreground text-center py-8">No tasks</p>
                  ) : (
                    tasksByStatus[status].map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onClick={() => handleTaskClick(task)}
                      />
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Details Dialog */}
        {selectedTask && (
          <TaskDialog
            task={selectedTask}
            open={showDialog}
            onOpenChange={setShowDialog}
            onTaskUpdated={() => {
              setSelectedTask(null);
              setShowDialog(false);
            }}
          />
        )}
      </div>
    </div>
  );
}
