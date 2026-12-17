import { Button } from '@/components/ui/button';
import { Bot, X } from 'lucide-react';

type ChatHeaderProps = {
  onClose: () => void;
};

export function ChatHeader({ onClose }: ChatHeaderProps) {
  return (
    <div className="bg-primary text-primary-foreground p-4 flex justify-between items-center rounded-t-xl shrink-0">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Bot className="w-6 h-6" />
          <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-primary"></span>
        </div>
        <h2 className="font-bold text-lg font-headline">EmbedAI</h2>
      </div>
      <Button variant="ghost" size="icon" onClick={onClose} className="text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground h-8 w-8">
        <X className="w-5 h-5" />
        <span className="sr-only">Close chat</span>
      </Button>
    </div>
  );
}
