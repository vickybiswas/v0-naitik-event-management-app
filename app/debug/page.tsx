'use client';

import { useEffect, useState } from 'react';
import { useDataStore } from '@/lib/data/dataStore';

export default function DebugPage() {
  const [status, setStatus] = useState('Loading...');
  const isInitialized = useDataStore((state) => state.isInitialized);
  const users = useDataStore((state) => state.users);
  const initialize = useDataStore((state) => state.initialize);

  useEffect(() => {
    try {
      console.log('[v0] Debug page mounted');
      console.log('[v0] Is initialized:', isInitialized);
      console.log('[v0] Users count:', users.length);

      if (!isInitialized) {
        console.log('[v0] Initializing store...');
        initialize();
      }

      setStatus(`Initialized: ${isInitialized}, Users: ${users.length}`);
    } catch (error) {
      console.error('[v0] Error:', error);
      setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }, [isInitialized, users.length, initialize]);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold text-foreground">Debug Page</h1>
        <p className="text-foreground/70">Status: {status}</p>
        <pre className="bg-card p-4 rounded border border-border text-foreground text-sm overflow-auto">
          {JSON.stringify(
            {
              isInitialized,
              usersCount: users.length,
              users: users.map((u) => ({ id: u.id, name: u.name, role_id: u.role_id })),
            },
            null,
            2
          )}
        </pre>
      </div>
    </div>
  );
}
