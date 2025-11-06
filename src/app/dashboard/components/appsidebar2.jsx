'use client';

import curveImage from '@/assets/icons/curve-arrow.svg';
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
} from '@/components/ui/sidebar';
import { items, salesChannelsItems } from '@/constants/sidebar-menu-data';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export function AppSidebar2() {
  const pathname = usePathname();
  const router = useRouter();
  const [openGroup, setOpenGroup] = useState(null);

  // Auto-expand group if current path matches a group with subItems
  useEffect(() => {
    const matchedGroup = items.find(
      (item) =>
        item.subItems &&
        (pathname === item.url || item.subItems.some((sub) => pathname === sub.url)),
    );
    if (matchedGroup) {
      setOpenGroup(matchedGroup.title);
    }
  }, [pathname]);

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

  return (
    <Sidebar
      className={cn(
        'sidebar-scrollbar mx-8 my-6 flex h-fit max-h-screen max-w-[275px] flex-col overflow-hidden overflow-y-auto rounded-[30px] border-none shadow-[0px_0px_40px_20px_#00000013]',
      )}
    >
      <SidebarHeader
        className={cn('flex items-center justify-center bg-white px-10 py-8 dark:bg-gray-900')}
      >
        <Link href='/'>
          <Image
            src={logoImg}
            width={300}
            height={100}
            alt='rrs_logo'
            priority
            className='min-w-44'
          />
        </Link>
      </SidebarHeader>
      <SidebarContent
        className={cn(
          'flex-grow overflow-y-auto border-none bg-white px-4 pb-8 shadow-none dark:bg-gray-900',
        )}
      >
        <SidebarMenu className={cn('gap-2 px-5')}>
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
                    <SidebarMenuButton
                      asChild
                      className={cn(
                        'rounded-lg px-8 py-[19px] font-medium',
                        isActive &&
                          'bg-primary hover:bg-primary active:bg-primary/90 font-bold hover:text-white active:text-white',
                      )}
                    >
                      <Link href={item.url}>
                        <Image
                          src={item?.img}
                          width={18}
                          height={18}
                          alt={item.title}
                          className={cn(
                            'text-primary mr-1.5 object-contain',
                            isActive && 'brightness-[1000] filter',
                          )}
                        />
                        <span className={cn('text-paragraph', isActive && 'text-white')}>
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
                {item?.subItems?.length && (
                  <Collapsible
                    open={openGroup === item.title}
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
                          <div className='flex w-1/2 items-center gap-2'>
                            <Image
                              src={item?.img}
                              width={18}
                              height={18}
                              alt={item.title}
                              className={cn(
                                'text-primary mr-1.5 object-contain',
                                isActive && 'brightness-[1000] filter',
                              )}
                            />
                            <span
                              className={cn('text-paragraph text-sm', isActive && 'text-white')}
                            >
                              {item.title}
                            </span>
                          </div>
                          <ChevronDown
                            className={cn(
                              'ml-auto w-1/2 cursor-pointer transition-transform group-data-[state=open]/collapsible:rotate-180',
                              isActive && 'text-white',
                            )}
                          />
                        </CollapsibleTrigger>
                      </SidebarGroupLabel>
                      <CollapsibleContent>
                        <SidebarGroupContent className={'relative py-2 pl-8'}>
                          <span className='absolute top-0 left-10 z-10 inline-block min-h-[calc(100%-30px)] w-[2px] bg-[#B5B5B5]'>
                            <span className='absolute -bottom-3 -left-3 z-10 h-7 w-7'>
                              <Image src={curveImage} width={32} height={32} alt={'curve_image'} />
                            </span>
                          </span>

                          <SidebarMenu className={cn('gap-2 px-0')}>
                            {item?.subItems?.map((item) => {
                              const pathArr = pathname.split('/').slice(2);
                              const isActive =
                                pathArr.length === 0
                                  ? '/dashboard' === item.url
                                  : pathArr.includes(item.url.split('/').slice(2).join('/'));
                              return (
                                <SidebarMenuItem key={item.title}>
                                  <SidebarMenuButton
                                    asChild
                                    className={cn(
                                      'px-8 py-[19px] font-medium',
                                      isActive && 'font-bold',
                                    )}
                                  >
                                    <Link href={item.url}>
                                      <span
                                        className={cn('text-small', isActive && 'text-primary')}
                                      >
                                        {item.title}
                                      </span>
                                    </Link>
                                  </SidebarMenuButton>
                                </SidebarMenuItem>
                              );
                            })}
                          </SidebarMenu>
                        </SidebarGroupContent>
                      </CollapsibleContent>
                    </SidebarGroup>
                  </Collapsible>
                )}
              </React.Fragment>
            );
          })}
        </SidebarMenu>
        <SidebarGroup>
          <SidebarGroupLabel
            className={cn(
              'mb-4 flex items-center justify-between gap-2 pr-5 pl-[46px] text-base font-semibold',
            )}
          >
            <span>Sales Channels</span>
            <ChevronRight />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className={cn('gap-2 px-5')}>
              {salesChannelsItems.map((item) => {
                const pathArr = pathname.split('/').slice(2);
                const isActive =
                  pathArr.length === 0
                    ? '/dashboard' === item.url
                    : pathArr.includes(item.url.split('/').slice(2).join('/'));
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className={cn('px-6 py-[19px] font-medium')}>
                      <Link href={item.url}>
                        {/* <item.icon className={cn('text-primary mr-1.5')} /> */}
                        <Image
                          src={item?.img}
                          width={18}
                          height={18}
                          alt={item.title}
                          className={cn(
                            'text-primary mr-1.5 object-contain',
                            isActive && 'brightness-[1000] filter',
                          )}
                        />
                        <span className={cn('text-paragraph')}>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel
            className={cn(
              'mb-2 flex items-center justify-between gap-2 pr-5 pl-[46px] text-base font-semibold',
            )}
          >
            <span>Apps</span>
            <ChevronRight />
          </SidebarGroupLabel>
          <SidebarGroupContent></SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
