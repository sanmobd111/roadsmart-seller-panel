import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import React from 'react';

const themeOptions = [
  {
    value: 'light',
    label: 'Light',
    icon: <Sun size={18} />,
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: <Moon size={18} />,
  },
  {
    value: 'system',
    label: 'System',
    icon: <Monitor size={18} />,
  },
];

export function DarkToggler() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const currentOption = themeOptions.find((opt) => opt.value === theme) || themeOptions[2];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className='shadow-user-menu grid h-10 w-10 cursor-pointer place-content-center rounded-full bg-white dark:bg-gray-900'>
        {currentOption.icon}
      </PopoverTrigger>
      <PopoverContent
        align='end'
        className={cn(
          'shadow-user-menu max-w-fit border border-gray-200 bg-white p-0 dark:border-gray-800 dark:bg-[#181C23]',
        )}
      >
        {themeOptions.map((opt) => (
          <button
            key={opt.value}
            className={cn(
              'flex items-center gap-2 px-4 py-3 text-sm font-semibold',
              theme === opt.value ? 'text-primary' : 'text-gray-900 dark:text-white',
              'w-full bg-transparent text-left',
              'hover:text-primary hover:bg-gray-100 dark:hover:bg-[#232837]',
            )}
            onClick={() => {
              setTheme(opt.value);
              setOpen(false);
            }}
          >
            {opt.icon}
            {opt.label}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}
