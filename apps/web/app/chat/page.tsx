'use client';

import { useAuth } from '@/components/providers/auth-provider';
import { ChatInterface } from '@/components/chat/chat-interface';
import { useRouter } from 'next/dist/client/components/navigation';

export default function ChatPage() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <span className="text-lg">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    const router = useRouter();
    router.push('/');
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <ChatInterface />
    </div>
  );
}