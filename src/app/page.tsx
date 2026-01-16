import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { ChatLayout } from '@/components/chat/chat-layout';

export default function Home() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <ChatLayout />
      </SidebarInset>
    </SidebarProvider>
  );
}
