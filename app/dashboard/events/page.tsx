'use client';

import { useMemo, useState } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import { useDataStore } from '@/lib/data/dataStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function EventsPage() {
  const { user } = useAuth();
  const events = useDataStore((state) => state.events);
  const tasks = useDataStore((state) => state.tasks);
  const [selectedEventId, setSelectedEventId] = useState<string>('');

  // Default to first event
  useMemo(() => {
    if (!selectedEventId && events.length > 0) {
      setSelectedEventId(events[0].id);
    }
  }, [events, selectedEventId]);

  const selectedEvent = events.find((e) => e.id === selectedEventId);
  const eventTasks = selectedEvent ? tasks.filter((t) => t.event_id === selectedEvent.id) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cancelled':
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
          <h1 className="text-3xl font-bold text-foreground">Events</h1>
          <p className="text-foreground/60">View and manage all events and their associated tasks.</p>
        </div>

        {/* Event Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Event</CardTitle>
            <CardDescription>Choose an event to view details and tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.map((event) => (
                <button
                  key={event.id}
                  onClick={() => setSelectedEventId(event.id)}
                  className={`p-4 rounded-lg border-2 transition text-left ${
                    selectedEventId === event.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50 bg-background'
                  }`}
                >
                  <h3 className="font-semibold text-foreground">{event.name}</h3>
                  <p className="text-sm text-foreground/60 mt-1 line-clamp-2">{event.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded capitalize ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                    <span className="text-xs text-foreground/60">
                      {tasks.filter((t) => t.event_id === event.id).length} tasks
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Selected Event Details */}
        {selectedEvent && (
          <>
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{selectedEvent.name}</CardTitle>
                    <CardDescription>{selectedEvent.description}</CardDescription>
                  </div>
                  <Badge className={getStatusColor(selectedEvent.status)}>
                    {selectedEvent.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-foreground/70">Total Tasks</p>
                    <p className="text-lg font-bold text-foreground mt-1">{eventTasks.length}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground/70">Completed</p>
                    <p className="text-lg font-bold text-green-600 dark:text-green-400 mt-1">
                      {eventTasks.filter((t) => t.status === 'completed').length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground/70">In Progress</p>
                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-1">
                      {eventTasks.filter((t) => t.status === 'in-progress').length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground/70">Pending</p>
                    <p className="text-lg font-bold text-amber-600 dark:text-amber-400 mt-1">
                      {eventTasks.filter((t) => t.status === 'pending').length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Event Tasks */}
            <Card>
              <CardHeader>
                <CardTitle>Event Tasks</CardTitle>
                <CardDescription>All tasks associated with this event</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-4 font-semibold text-foreground">Task Name</th>
                        <th className="text-left py-2 px-4 font-semibold text-foreground">Status</th>
                        <th className="text-left py-2 px-4 font-semibold text-foreground">Priority</th>
                        <th className="text-left py-2 px-4 font-semibold text-foreground">Assigned To</th>
                        <th className="text-left py-2 px-4 font-semibold text-foreground">Dependencies</th>
                      </tr>
                    </thead>
                    <tbody>
                      {eventTasks.map((task) => {
                        const assignedUser = useDataStore.getState().users.find((u) => u.id === task.assigned_user_id);
                        return (
                          <tr key={task.id} className="border-b border-border hover:bg-background/50 transition">
                            <td className="py-3 px-4 text-foreground font-semibold">{task.name}</td>
                            <td className="py-3 px-4">
                              <span className={`text-xs font-semibold px-2 py-1 rounded capitalize ${getStatusColor(task.status)}`}>
                                {task.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-foreground/70 capitalize">{task.priority || '-'}</td>
                            <td className="py-3 px-4 text-foreground/70">{assignedUser?.name}</td>
                            <td className="py-3 px-4 text-foreground/70 text-xs">{task.dependencies.length}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
