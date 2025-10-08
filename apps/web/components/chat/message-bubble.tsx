'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { formatDateTime } from '@/lib/utils';

interface Message {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata?: {
    tool_calls?: any[];
    requires_confirmation?: boolean;
  };
}

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { type, content, timestamp } = message;

  if (type === 'system') {
    return (
      <div className="flex justify-center">
        <div className="rounded-lg bg-secondary px-3 py-2 text-center text-xs text-secondary-foreground">
          {content}
        </div>
      </div>
    );
  }

  const isUser = type === 'user';

  return (
    <div className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-4 py-3 text-sm',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-muted-foreground'
        )}
      >
        <div className="whitespace-pre-wrap break-words">{content}</div>
        {timestamp && (
          <div
            className={cn(
              'mt-1 text-xs opacity-70',
              isUser ? 'text-right' : 'text-left'
            )}
          >
            {formatDateTime(timestamp)}
          </div>
        )}
        
        {message.metadata?.requires_confirmation && (
          <div className="mt-3 flex space-x-2">
            <button className="rounded bg-green-600 px-3 py-1 text-xs text-white hover:bg-green-700">
              Approve
            </button>
            <button className="rounded bg-red-600 px-3 py-1 text-xs text-white hover:bg-red-700">
              Deny
            </button>
          </div>
        )}
      </div>
    </div>
  );
}