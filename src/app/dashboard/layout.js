import { SidebarProvider } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { AppSidebar } from './components/appsidebar';

export default function DashboardLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className={cn('relative w-full overflow-hidden p-4')}>
        <div className='w-full lg:!w-[87%] mx-auto md:px-4 md:pt-0 md:pl-8'>{children}</div>
      </main>
    </SidebarProvider>
  );
}
