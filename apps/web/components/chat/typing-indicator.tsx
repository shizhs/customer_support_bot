'use client';

import * as React from 'react';

export function TypingIndicator() {
  return (
    <div className="flex items-center space-x-1">
      <span className="text-sm text-muted-foreground">Assistant is typing</span>
      <div className="flex space-x-1">
        <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]"></div>
        <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]"></div>
        <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"></div>
      </div>
    </div>
  );
}