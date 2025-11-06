'use client';
import userImg from '@/assets/user.jpg';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  // DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  // DropdownMenuSub,
  // DropdownMenuSubContent,
  // DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { clearUser } from '@/store/features/user-slice';
import { Bell, ChevronDown, LogOut, Settings, User2 } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';

export function UserControls() {
  const router = useRouter();
  const dispatch = useDispatch();

  return (
    <>
      {/* user image, name and dropdown  */}
      <div className='flex items-center gap-3'>
        {/* theme toggler */}
        {/* <DarkToggler /> */}
        {/* bell icon */}

        {/* notification dropdown  */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className='shadow-user-menu relative grid h-10 w-10 cursor-pointer place-content-center rounded-full bg-white dark:bg-gray-900'>
              <Bell size={18} />
              <span className='absolute top-2 right-2 inline-block h-2.5 w-2.5 rounded-full border border-white bg-red-500 dark:border-gray-900'></span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align='end'
            className={cn('w-80 translate-y-[12px] p-0 dark:bg-gray-900')}
          >
            <DropdownMenuLabel className={cn('bg-primary p-3 text-white')}>
              Notifications
            </DropdownMenuLabel>
            <DropdownMenuGroup className={cn('max-h-[250px] space-y-2 overflow-y-auto p-2')}>
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className={cn('rounded-none border-l-2')}>
                  {notification.title}
                  <DropdownMenuShortcut>{notification.time}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* user  */}
        <div className='shadow-user-menu flex cursor-pointer items-center gap-2 rounded-full bg-white p-1 dark:bg-gray-900'>
          <Image
            src={userImg}
            width={100}
            height={100}
            alt='user_image'
            className={'max-h-8 min-h-8 max-w-8 min-w-8 rounded-full object-cover'}
          />
          {/* user dropdown for profile logout etc  */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className={'text-heading flex items-center gap-2 text-sm font-bold'}>
                <span>Lorem Ipsum</span>
                <ChevronDown size={20} />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-48 translate-y-[24px] dark:bg-gray-900'>
              <DropdownMenuLabel className='px-6'>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup className='p-1'>
                <DropdownMenuItem className='flex items-center px-5'>
                  <User2 />
                  Profile
                  {/* <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut> */}
                </DropdownMenuItem>
                <DropdownMenuItem className='flex items-center px-5'>
                  <Settings />
                  Settings
                  {/* <DropdownMenuShortcut>⌘S</DropdownMenuShortcut> */}
                </DropdownMenuItem>
              </DropdownMenuGroup>
              {/* <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem>Email</DropdownMenuItem>
                      <DropdownMenuItem>Message</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>More...</DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuItem>
                  New Team
                  <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>GitHub</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuItem disabled>API</DropdownMenuItem> */}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className='text-primary group m-1 mt-2 flex items-center px-6'
                onClick={() => {
                  // localStorage.removeItem('isLoggedIn');
                  dispatch(clearUser());
                  toast.success('Logged out successfully');
                  router.push('/signin');
                }}
              >
                <LogOut className='text-primary' />
                <span className='group-hover:text-primary'>Log out</span>
                {/* <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut> */}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
}

const notifications = [
  {
    id: 1,
    title: 'Engine Oil Level Low',
    time: '10:00 PM',
  },
  {
    id: 2,
    title: 'Tire Pressure Warning',
    time: '12:00 AM',
  },
  {
    id: 3,
    title: 'Brake System Alert',
    time: '1:00 AM',
  },
  {
    id: 4,
    title: 'Battery Charge Low',
    time: '2:00 AM',
  },
  {
    id: 5,
    title: 'Door Open Warning',
    time: '3:00 AM',
  },
  {
    id: 6,
    title: 'Scheduled Maintenance Due',
    time: '4:00 AM',
  },
  {
    id: 7,
    title: 'Headlight Bulb Failure',
    time: '10:00 PM',
  },
  {
    id: 8,
    title: 'Coolant Temperature High',
    time: '12:00 AM',
  },
  {
    id: 9,
    title: 'Fuel Level Low',
    time: '1:00 AM',
  },
  {
    id: 10,
    title: 'Parking Brake Engaged',
    time: '2:00 AM',
  },
  {
    id: 11,
    title: 'Washer Fluid Low',
    time: '3:00 AM',
  },
  {
    id: 12,
    title: 'ABS System Alert',
    time: '4:00 AM',
  },
  {
    id: 13,
    title: 'Traction Control Activated',
    time: '10:00 PM',
  },
  {
    id: 14,
    title: 'Airbag System Warning',
    time: '12:00 AM',
  },
  {
    id: 15,
    title: 'Rear Seatbelt Unbuckled',
    time: '1:00 AM',
  },
];
