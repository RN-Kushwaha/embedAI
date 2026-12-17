import { Card, CardContent } from '@/components/ui/card';
import { ChatHeader } from './ChatHeader';
import { ChatMessageList } from './ChatMessageList';
import { ChatInput } from './ChatInput';
import { useChat } from '@/hooks/use-chat';

type ChatWindowProps = {
  onClose: () => void;
};

export function ChatWindow({ onClose }: ChatWindowProps) {
  const { messages, sendMessage, isLoading } = useChat();

  return (
    <Card className="w-full h-full flex flex-col shadow-2xl rounded-xl border-2 border-primary/20">
      <ChatHeader onClose={onClose} />
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ChatMessageList messages={messages} isLoading={isLoading} />
      </CardContent>
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </Card>
  );
}
