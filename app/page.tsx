import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Users, GitBranch, BarChart3, Shield, Calendar } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/50 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-foreground">Naitik</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground/70 hover:text-foreground transition">
              Features
            </a>
            <a href="#how-it-works" className="text-foreground/70 hover:text-foreground transition">
              How it Works
            </a>
            <a href="#benefits" className="text-foreground/70 hover:text-foreground transition">
              Benefits
            </a>
          </div>
          <Link href="/login">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
                Orchestrate Complex Events with <span className="text-primary">Precision</span>
              </h1>
              <p className="text-lg text-foreground/70 text-balance leading-relaxed">
                Naitik is the complete event management platform built for teams that handle intricate workflows, task dependencies, and
                role-based responsibilities. Plan, execute, and track every detail of your events with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/login">
                  <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
                    Launch Dashboard <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View Demo
                </Button>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative h-96 rounded-xl overflow-hidden bg-card border border-border shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-3 bg-primary/30 rounded w-3/4" />
                  <div className="h-3 bg-primary/30 rounded w-1/2" />
                </div>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <div className="w-12 h-12 rounded-lg bg-primary/40" />
                    <div className="flex-1 space-y-1">
                      <div className="h-2 bg-primary/30 rounded" />
                      <div className="h-2 bg-primary/30 rounded w-2/3" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-12 h-12 rounded-lg bg-accent/40" />
                    <div className="flex-1 space-y-1">
                      <div className="h-2 bg-accent/30 rounded" />
                      <div className="h-2 bg-accent/30 rounded w-2/3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features for Event Teams</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Everything you need to manage complex workflows, team collaboration, and event execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition group">
              <GitBranch className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition" />
              <h3 className="text-lg font-semibold text-foreground mb-2">DAG-Based Workflows</h3>
              <p className="text-foreground/70">
                Define task dependencies as Directed Acyclic Graphs. Automatically manage task sequencing and unlock tasks when dependencies
                are complete.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition group">
              <Users className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Role-Based Access Control</h3>
              <p className="text-foreground/70">
                Granular permissions system with event-level and global scopes. Control who can create, edit, delete, and view each resource.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition group">
              <Zap className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Kanban Board</h3>
              <p className="text-foreground/70">
                Drag-and-drop task management with visual status tracking. Quickly transition tasks through your workflow states.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition group">
              <BarChart3 className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Complete Audit Trail</h3>
              <p className="text-foreground/70">
                Immutable activity logs capture every action. Track status changes, assignments, and modifications for compliance.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition group">
              <Shield className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Workflow Templates</h3>
              <p className="text-foreground/70">
                Reusable workflow templates for recurring event types. Configure once, deploy instantly for consistent processes.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition group">
              <Calendar className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Real-time Notifications</h3>
              <p className="text-foreground/70">
                Stay informed with instant notifications for task assignments, status changes, and dependency readiness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-16 text-center">Simple Workflow</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Define Events', desc: 'Create events and select workflow templates' },
              { step: 2, title: 'Configure Tasks', desc: 'Set up tasks with dependencies and roles' },
              { step: 3, title: 'Assign Team', desc: 'Assign tasks to team members' },
              { step: 4, title: 'Execute & Track', desc: 'Complete tasks and monitor progress' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                {idx < 3 && (
                  <div className="hidden md:block absolute right-0 top-6 w-8 h-px bg-border transform translate-x-full" />
                )}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-24 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-foreground">Why Teams Choose Naitik</h2>

              {[
                { title: 'Reduce Coordination Overhead', desc: 'Eliminate endless emails and unclear task status with centralized visibility.' },
                { title: 'Ensure Consistency', desc: 'Enforce structured workflows and role-based approvals for quality control.' },
                { title: 'Improve Accountability', desc: 'Complete audit trails show exactly who did what and when for full traceability.' },
                { title: 'Scale Seamlessly', desc: 'Handle simple events and complex multi-week productions with the same platform.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8 border border-border min-h-96 flex items-center justify-center">
              <div className="text-center">
                <Users className="w-16 h-16 text-primary/50 mx-auto mb-4" />
                <p className="text-foreground/60">Built by teams, for teams managing complex events</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Master Event Workflows?</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Join teams delivering complex events with confidence. Start with demo data and explore the full power of Naitik.
          </p>
          <Link href="/login">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Launch Dashboard <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto text-center text-foreground/60 text-sm">
          <p>&copy; 2024 Naitik Event Management. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
