import { Switch } from "@/components/ui/switch";
import { ChevronRight } from "lucide-react";

export function NotificationItem({ title, description, hasToggle = false, defaultToggled = false }) {
  return (
    <div className='flex items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700'>
      <div className='flex-1'>
        <h3 className='font-medium'>{title}</h3>
        <p className='text-paragraph mt-1 text-sm'>{description}</p>
      </div>
      <div className='flex items-center gap-3'>
        {hasToggle && <Switch defaultChecked={defaultToggled} />}
        <ChevronRight className='h-5 w-5 text-gray-400' />
      </div>
    </div>
  );
}