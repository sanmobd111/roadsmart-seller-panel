'use client';

import curveImage from '@/assets/icons/curve-arrow.svg';
import logoIcon from '@/assets/logo-icon.png';
import logoImg from '@/assets/logo.png';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { items } from '@/constants/sidebar-menu-data';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [openGroup, setOpenGroup] = useState(null);
  const { open: sidebarOpen, state } = useSidebar();
  // const [hoveredItem, setHoveredItem] = useState(null);

  // Auto-expand group if current path matches a group with subItems
  useEffect(() => {
    const matchedGroup = items.find(
      (item) =>
        item.subItems &&
        (pathname === item.url || item.subItems.some((sub) => pathname === sub.url)),
    );
    if (matchedGroup && sidebarOpen) {
      setOpenGroup(matchedGroup.title);
    }
  }, [pathname, sidebarOpen]);

  // Close any expanded subItems when sidebar is collapsed
  useEffect(() => {
    if (!sidebarOpen) {
      setOpenGroup(null);
    }
  }, [sidebarOpen]);

  const [hoveredSubItem, setHoveredSubItem] = useState(null);

  const handleGroupClick = (item) => {
    const groupKey = item.title;
    const groupPath = item.url;
    const isOpen = openGroup === groupKey;
    const isCurrentPath = pathname === groupPath;

    if (isOpen && isCurrentPath) {
      // If open and on same path, close and navigate
      setOpenGroup(null);
      router.push(groupPath);
    } else {
      // Always open the clicked group and navigate
      setOpenGroup(groupKey);
      router.push(groupPath);
    }
  };

  const handleMouseEnter = (item) => {
    if (!sidebarOpen && item.subItems) {
      setHoveredSubItem(item);
    }
  };

  const handleMouseLeave = () => {
    setHoveredSubItem(null);
  };

  return (
    <TooltipProvider delayDuration={10}>
      <Sidebar
        collapsible='icon'
        variant='sidebar'
        className={cn(
          'min-w-[70px] overflow-hidden border-r border-input bg-white py-5 2xl:min-w-[70px] dark:bg-gray-900',
        )}
      >
        <SidebarHeader
          className={cn(
            'flex items-center justify-center bg-white py-4 dark:bg-gray-900',
            sidebarOpen ? 'px-6' : 'px-2',
          )}
        >
          <Link href='/'>
            <div
              className={cn(
                'flex items-center justify-start',
                !sidebarOpen && 'w-[3rem] justify-center',
              )}
            >
              {sidebarOpen ? (
                <Image
                  src={logoImg}
                  width={300}
                  height={100}
                  alt='rrs_logo'
                  priority
                  className='max-w-48 min-w-48'
                />
              ) : (
                <Image
                  src={logoIcon}
                  width={36}
                  height={36}
                  alt='rrs_logo_icon'
                  priority
                  className='h-9 w-9 object-contain'
                />
              )}
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent
          className={cn(
            'sidebar-scrollbar overflow-auto border-none bg-white pt-4 shadow-none dark:bg-gray-900',
          )}
        >
          <SidebarMenu className={cn('gap-2 px-2', sidebarOpen ? 'px-6' : 'px-4.5')}>
            {items.map((item) => {
              const pathArr = pathname.split('/').slice(2);
              const isActive =
                pathArr.length === 0
                  ? '/dashboard' === item.url
                  : pathArr.includes(item.url.split('/').slice(2).join('/'));
              return (
                <React.Fragment key={item.title}>
                  {!item?.subItems && (
                    <SidebarMenuItem>
                      <Link href={item.url} className='flex items-center justify-center'>
                        <SidebarMenuButton
                          className={cn(
                            'rounded-lg px-8 py-[19px] font-medium',
                            isActive &&
                              'bg-primary hover:bg-primary active:bg-primary/90 font-bold hover:text-white active:text-white',
                            !sidebarOpen && 'my-1',
                          )}
                        >
                          <Image
                            src={item?.img}
                            width={18}
                            height={18}
                            alt={item.title}
                            title={!sidebarOpen ? item.title : ''}
                            className={cn(
                              'text-primary object-contain',
                              !sidebarOpen ? 'mx-auto scale-150' : 'mr-1.5',
                              isActive && 'brightness-[1000] filter',
                            )}
                          />
                          {sidebarOpen && (
                            <span className={cn('text-paragraph', isActive && 'text-white')}>
                              {item.title}
                            </span>
                          )}
                        </SidebarMenuButton>
                      </Link>
                    </SidebarMenuItem>
                  )}

                  {item?.subItems?.length && (
                    <SidebarMenuItem
                      onMouseEnter={() => handleMouseEnter(item)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {sidebarOpen ? (
                        <Collapsible
                          open={openGroup === item.title && sidebarOpen}
                          onOpenChange={(open) => setOpenGroup(open ? item.title : null)}
                          className='group/collapsible'
                        >
                          <SidebarGroup className={'!p-0'}>
                            <SidebarGroupLabel asChild>
                              <CollapsibleTrigger
                                className={cn(
                                  'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex w-full cursor-pointer items-center rounded-lg px-8 py-[19px] pr-2 font-medium',
                                  isActive &&
                                    'bg-primary hover:bg-primary active:bg-primary/90 font-bold hover:text-white active:text-white',
                                )}
                                onClick={() => handleGroupClick(item)}
                              >
                                <div
                                  className={cn(
                                    'flex items-center gap-2',
                                    sidebarOpen ? 'w-1/2' : 'w-full justify-center',
                                  )}
                                >
                                  <Image
                                    src={item?.img}
                                    width={18}
                                    height={18}
                                    alt={item.title}
                                    title={!sidebarOpen ? item.title : ''}
                                    className={cn(
                                      'text-primary object-contain',
                                      sidebarOpen ? 'mr-1.5' : 'mx-auto',
                                      isActive && 'brightness-[1000] filter',
                                    )}
                                  />
                                  {sidebarOpen && (
                                    <span
                                      className={cn(
                                        'text-paragraph text-sm',
                                        isActive && 'text-white',
                                      )}
                                    >
                                      {item.title}
                                    </span>
                                  )}
                                </div>
                              </CollapsibleTrigger>
                            </SidebarGroupLabel>
                            <CollapsibleContent>
                              <SidebarGroupContent className={'relative py-2 pl-[24px] lg:pl-[29px] 2xl:pl-6'}>
                                <div
                                  className={cn('min-h-[calc(100%-30px)] w-[2px] bg-[#B5B5B5] absolute left-[38px] z-10 top-0')}
                                >
                                  
                                </div>
                                <SidebarMenu className={cn('gap-2 px-0')}>
                                  {item?.subItems?.map((subItem) => {
                                    const isActive =
                                      pathname === subItem.url ||
                                      pathname.startsWith(`${subItem.url}/`);

                                    return (
                                      <SidebarMenuItem
                                        key={subItem.title}
                                        onMouseEnter={() =>
                                          setHoveredSubItem(subItem.title)
                                        }
                                        onMouseLeave={() => setHoveredSubItem(null)}
                                      >
                                        <Link href={subItem.url}>
                                          <SidebarMenuButton
                                            className={cn(
                                              'peer w-full px-0 py-[19px] font-medium',
                                              isActive && 'bg-gray-50 dark:bg-gray-800 font-bold',
                                              
                                            )}
                                          >
                                            <div className='flex w-full items-center gap-2'>
                                              <div className='w-8'>
                                                {isActive && (
                                                  <Image
                                                    src={curveImage}
                                                    width={32}
                                                    height={32}
                                                    alt={'curve_image'}
                                                  />
                                                )}
                                                {hoveredSubItem === subItem.title &&
                                                  !isActive && (
                                                    <Image
                                                      src={curveImage}
                                                      width={32}
                                                      height={32}
                                                      className='opacity-50'
                                                      alt={'curve_image'}
                                                    />
                                                  )}
                                              </div>

                                              <span
                                                className={cn(
                                                  'text-small',
                                                  isActive && '!font-medium',
                                                )}
                                              >
                                                {subItem.title}
                                              </span>
                                            </div>
                                          </SidebarMenuButton>
                                        </Link>
                                      </SidebarMenuItem>
                                    );
                                  })}
                                </SidebarMenu>
                              </SidebarGroupContent>
                            </CollapsibleContent>
                          </SidebarGroup>
                        </Collapsible>
                      ) : (
                        <>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div
                                onClick={() => router.push(item.url)}
                                className='flex items-center justify-center'
                              >
                                <SidebarMenuButton
                                  className={cn(
                                    'rounded-lg px-8 py-[19px] font-medium',
                                    isActive &&
                                      'bg-primary hover:bg-primary active:bg-primary/90 font-bold hover:text-white active:text-white',
                                      !sidebarOpen && 'my-1',
                                  )}
                                >
                                  <Image
                                    src={item?.img}
                                    width={18}
                                    height={18}
                                    alt={item.title}
                                    title={item.title}
                                    className={cn(
                                      'text-primary mx-auto object-contain',
                                      isActive && 'brightness-[1000] filter',
                                    sidebarOpen ? '' : 'scale-150',
                                    )}
                                  />
                                </SidebarMenuButton>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent
                              side='right'
                              align='start'
                              sideOffset={5}
                              className='rounded-md border border-gray-200 bg-white p-2 shadow-lg'
                            >
                              <div className='flex min-w-48 flex-col gap-1'>
                                <div className='mb-1 border-b px-3 py-1.5 font-medium text-gray-800'>
                                  {item.title}
                                </div>
                                {item.subItems.map((subItem) => {
                                  const isSubActive = pathname === subItem.url;
                                  return (
                                    <Link
                                      key={subItem.title}
                                      href={subItem.url}
                                      className={cn(
                                        'text-primary hover:bg-primary/5 rounded px-3 py-1.5 text-xs',
                                        isSubActive && 'bg-primary hover:bg-primary/90 text-white',
                                      )}
                                    >
                                      {subItem.title}
                                    </Link>
                                  );
                                })}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </>
                      )}
                    </SidebarMenuItem>
                  )}
                </React.Fragment>
              );
            })}
          </SidebarMenu>
        </SidebarContent>
        <SidebarTrigger
          className={cn('absolute right-0 bottom-10', sidebarOpen ? 'rotate-180' : 'rotate-0')}
        />
      </Sidebar>
    </TooltipProvider>
  );
}
