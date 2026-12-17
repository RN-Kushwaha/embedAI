import { Bot } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 animate-in fade-in-0 slide-in-from-bottom-4 duration-300 justify-start">
      <Avatar className="w-8 h-8 shrink-0">
        <AvatarFallback className="bg-accent text-accent-foreground">
          <Bot className="w-5 h-5" />
        </AvatarFallback>
      </Avatar>
      <div className="bg-card text-card-foreground rounded-2xl rounded-bl-none p-3 shadow-sm">
        <div className="flex gap-1 items-center h-5">
            <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"></span>
        </div>
      </div>
    </div>
  );
}
