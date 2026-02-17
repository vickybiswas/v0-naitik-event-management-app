'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth/authContext';
import { useDataStore } from '@/lib/data/dataStore';
import { Calendar, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { user, isLoading, login } = useAuth();
  const users = useDataStore((state) => state.users);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user && !isLoading) {
      const userRole = useDataStore.getState().getUserRole(user.id);
      if (userRole?.access_level === 'global') {
        router.push('/dashboard/admin');
      } else {
        router.push('/dashboard');
      }
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  const handleLogin = async (userId: string) => {
    setIsSubmitting(true);
    setSelectedUserId(userId);

    // Simulate login delay
    setTimeout(() => {
      login(userId);
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="p-3 bg-primary/20 rounded-lg">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Naitik Event Management</h1>
          <p className="text-foreground/60">Demo Login - Select Your Role</p>
        </div>

        {/* Login Card */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle>Select User Account</CardTitle>
            <CardDescription>Choose a demo user to explore Naitik with different roles and permissions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {users.length === 0 ? (
              <div className="text-center py-8">
                <Loader2 className="w-6 h-6 text-primary animate-spin mx-auto mb-2" />
                <p className="text-foreground/60">Loading user accounts...</p>
              </div>
            ) : (
              <div className="space-y-3">
                {users.map((u) => {
                  const userRole = useDataStore.getState().getUserRole(u.id);
                  return (
                    <button
                      key={u.id}
                      onClick={() => handleLogin(u.id)}
                      disabled={isSubmitting}
                      className="w-full p-4 text-left border border-border rounded-lg hover:bg-card/50 hover:border-primary/50 transition disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <p className="font-semibold text-foreground group-hover:text-primary transition">{u.name}</p>
                          <p className="text-sm text-foreground/60">{u.email}</p>
                          <p className="text-xs text-primary mt-2">
                            {userRole?.name} • {userRole?.access_level === 'global' ? 'Global Access' : 'Event Access'}
                          </p>
                        </div>
                        {isSubmitting && selectedUserId === u.id && (
                          <Loader2 className="w-4 h-4 text-primary animate-spin" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2">
          <p className="font-semibold text-sm text-foreground">Demo Information</p>
          <ul className="text-sm text-foreground/70 space-y-1">
            <li>• Alice (Event Manager) - Can manage tasks and view audit trails</li>
            <li>• Bob (Coordinator) - Can create and edit tasks within events</li>
            <li>• Charlie (Executor) - Can update task status and add remarks</li>
            <li>• Diana (Admin) - Full access to all features and settings</li>
            <li>• Evan (Viewer) - Read-only access to tasks and events</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
