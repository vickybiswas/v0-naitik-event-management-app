'use client';

import { useState, useMemo } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { useData } from '@/lib/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';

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

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    // Get the new status from the destination droppable
    const newStatus = destination.droppableId;
    const task = tasks.find((t) => t.id === draggableId);
    
    if (task && updateTask) {
      updateTask(draggableId, {
        status: newStatus as any,
        remarks: `Moved from ${task.status}`,
      });
    }
  };

  const handleStatusChange = (newStatus: string) => {
    if (selectedTask && updateTask) {
      updateTask(selectedTask, {
        status: newStatus as any,
        remarks: remarks || 'Status updated',
      });
      setSelectedTask(null);
      setRemarks('');
    }
  };

  return (
    <>
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex-1 overflow-auto bg-background">
        <div className="p-8 space-y-6">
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

          {/* Kanban Board with Drag-Drop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-4">
            {statusOrder.map((status) => (
              <div key={status} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-foreground capitalize">{status.replace('-', ' ')}</h2>
                  <span className="px-2 py-1 text-xs bg-muted text-foreground/70 rounded">{tasksByStatus[status].length}</span>
                </div>

                <Droppable droppableId={status} isDropDisabled={false} isCombineEnabled={false}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`space-y-3 min-h-96 p-4 rounded-lg border-2 transition ${
                        snapshot.isDraggingOver
                          ? 'bg-primary/10 border-primary/50'
                          : 'bg-muted/30 border-border'
                      }`}
                    >
                      {tasksByStatus[status].map((task, index) => {
                        const event = events.find((e) => e.id === task.event_id);
                        return (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`transition ${snapshot.isDragging ? 'opacity-50' : ''}`}
                              >
                                <Card
                                  onClick={() => setSelectedTask(task.id)}
                                  className="cursor-pointer hover:shadow-md transition border-l-4 border-l-primary hover:bg-card/80"
                                >
                                  <CardContent className="p-4 space-y-2">
                                    <p className="font-semibold text-foreground text-sm line-clamp-2">{task.name}</p>
                                    <p className="text-xs text-foreground/60">{event?.name || 'Unknown Event'}</p>
                                    <div className="flex items-center justify-between pt-2">
                                      <span className={`px-2 py-0.5 text-xs font-medium rounded capitalize ${statusColors[status as keyof typeof statusColors]}`}>
                                        {task.status}
                                      </span>
                                      {task.dependencies && task.dependencies.length > 0 && (
                                        <span className="text-xs text-foreground/50">Deps: {task.dependencies.length}</span>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>
                            )}
                          </Draggable>
                        );
                      })}
                      {tasksByStatus[status].length === 0 && (
                        <div className="flex items-center justify-center h-32 text-foreground/40">
                          <p className="text-sm">No tasks</p>
                        </div>
                      )}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DragDropContext>

    {/* Task Details Modal */}
    <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Task Details</DialogTitle>
            <DialogDescription>{selectedTaskData?.name}</DialogDescription>
          </DialogHeader>
          {selectedTaskData && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Task Name</label>
                <p className="text-foreground mt-1">{selectedTaskData.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Current Status</label>
                <p className="text-foreground mt-1 capitalize">{selectedTaskData.status.replace('-', ' ')}</p>
              </div>
              {selectedTaskData.remarks && (
                <div>
                  <label className="text-sm font-medium text-foreground">Remarks</label>
                  <p className="text-foreground/70 mt-1 text-sm">{selectedTaskData.remarks}</p>
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-foreground">Add Remarks</label>
                <Textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Add notes for this update..."
                  className="mt-2 min-h-20"
                />
              </div>
              <div className="space-y-2 border-t border-border pt-4">
                <label className="text-sm font-medium text-foreground">Change Status</label>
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
                        {status.replace('-', ' ')}
                      </Button>
                    ))}
                </div>
              </div>
              <Button onClick={() => setSelectedTask(null)} variant="ghost" className="w-full">
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DragDropContext>
    </>
  );
}
