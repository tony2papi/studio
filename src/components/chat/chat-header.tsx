import { SidebarTrigger } from '@/components/ui/sidebar';

export function ChatHeader() {
  return (
    <div className="flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm">
       <SidebarTrigger className="md:hidden" />
      <h1 className="font-headline text-lg font-semibold md:text-xl">
        Chatbot Mantenimiento
      </h1>
    </div>
  );
}
