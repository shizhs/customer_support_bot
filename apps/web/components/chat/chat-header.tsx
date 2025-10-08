'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/providers/auth-provider';

export function ChatHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between border-b bg-card px-4 py-3 shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <span className="text-sm font-medium">🤖</span>
        </div>
        <div>
          <h1 className="text-lg font-semibold">Travel Assistant</h1>
          <p className="text-xs text-muted-foreground">
            How can I help you today?
          </p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        {user && (
          <div className="text-right">
            <p className="text-sm font-medium">{user.first_name} {user.last_name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            // Toggle theme, settings, etc.
          }}
        >
          ⚙️
        </Button>
        {user && (
          <Button
            variant="outline"
            size="sm"
            onClick={logout}
          >
            Logout
          </Button>
        )}
      </div>
    </header>
  );
}