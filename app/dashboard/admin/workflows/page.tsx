'use client';

import { useAuth } from '@/lib/auth/authContext';
import { useDataStore } from '@/lib/data/dataStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function WorkflowsPage() {
  const { user } = useAuth();
  const workflows = useDataStore((state) => state.workflows);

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

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Workflow Templates</h1>
          <p className="text-foreground/60">Create and manage reusable workflow templates for consistent event processes.</p>
        </div>

        {/* Workflows Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workflows.map((workflow) => (
            <Card key={workflow.id} className="hover:border-primary/50 transition">
              <CardHeader>
                <CardTitle>{workflow.name}</CardTitle>
                <CardDescription>
                  {workflow.dag_definition.nodes.length} tasks · {workflow.dag_definition.edges.length} dependencies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Tasks */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground/70">Tasks</p>
                  <div className="space-y-1">
                    {workflow.dag_definition.nodes.map((node) => (
                      <p key={node.id} className="text-sm text-foreground/60 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        {node.task_name}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Dependencies Info */}
                {workflow.dag_definition.edges.length > 0 && (
                  <div className="space-y-2 p-3 bg-background border border-border rounded-lg">
                    <p className="text-xs font-semibold text-foreground/70">Dependencies</p>
                    <div className="space-y-1">
                      {workflow.dag_definition.edges.slice(0, 3).map((edge, idx) => {
                        const fromNode = workflow.dag_definition.nodes.find((n) => n.id === edge.from);
                        const toNode = workflow.dag_definition.nodes.find((n) => n.id === edge.to);
                        return (
                          <p key={idx} className="text-xs text-foreground/60">
                            {fromNode?.task_name} → {toNode?.task_name}
                          </p>
                        );
                      })}
                      {workflow.dag_definition.edges.length > 3 && (
                        <p className="text-xs text-foreground/60 italic">
                          +{workflow.dag_definition.edges.length - 3} more...
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Template Badge */}
                {workflow.is_template && (
                  <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary">
                    Template
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
