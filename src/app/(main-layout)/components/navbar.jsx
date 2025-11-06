'use client';

import logoImg from '@/assets/logo.png';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { clearUser } from '@/store/features/user-slice';
import { BellIcon, LogOut, Menu, ShoppingCart, SwatchBook, UserIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  // const [loggedIn, setLoggedIn] = useState(false);
  const user = useSelector((state) => state.user?.user);

  const loggedIn = user?.email;



  const navLinks = [
    // { href: '/shop', label: 'Shop' },
    { href: '/vehicles', label: 'Vehicles' },
    { href: '/parts', label: 'Parts' },
    { href: '/services', label: 'Services' },
  ];

  // useEffect(() => {
  //   setLoggedIn(localStorage.getItem('isLoggedIn'));
  // }, []);

  return (
    <header className='w-full py-4'>
      <div className='container mx-auto'>
        <div className='flex h-16 items-center justify-between'>
          {/* Logo */}
          <div className='flex'>
            <Link href='/' className='flex items-center space-x-2'>
              <Image src={logoImg} width={160} height={60} alt='logo' className='' />
              {/* <div>
                <div className='text-paragraph pl-2 font-medium xl:text-lg'>Shop</div>
              </div> */}
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className='hidden items-center space-x-4 md:flex'>
            {/* Desktop Navigation */}
            {loggedIn && (
              <>
                <nav className='hidden items-center md:flex'>
                  {navLinks.map((link) => (
                    <Button key={link.href} variant={'ghost'}>
                      <Link
                        href={link.href}
                        className='text-paragraph hover:!text-primary transform font-medium transition-colors duration-300 xl:text-lg'
                      >
                        {link.label}
                      </Link>
                    </Button>
                  ))}
                </nav>
                <UserNav />
              </>
            )}
            {!loggedIn && (
              <>
                <Link href='/signin'>
                  <Button variant='ghost' className='text-paragraph hover:text-primary lg:text-lg'>
                    Sign In
                  </Button>
                </Link>
                <Link href='/signup'>
                  <Button className='bg-primary hover:bg-primary/90 py-5.5 text-white lg:px-6 lg:text-lg'>
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant='ghost' size='icon' className='md:hidden'>
                <Menu className='h-6 w-6' />
                <span className='sr-only'>Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side='right' className='w-[300px] p-6 sm:w-[400px]'>
              <SheetTitle className='flex items-center justify-between'>
                <Link href='/' className='flex items-center space-x-2'>
                  <Image
                    src={logoImg}
                    width={200}
                    height={40}
                    alt='logo'
                    className='object-contain'
                  />
                </Link>
              </SheetTitle>
              <div className='mt-8 flex flex-col space-y-4'>
                {loggedIn &&
                  navLinks.map((link) => (
                    <Button key={link.href} variant={'ghost'}>
                      <Link
                        href={link.href}
                        className='text-paragraph hover:!text-primary transform font-medium transition-colors duration-300 xl:text-lg'
                      >
                        {link.label}
                      </Link>
                    </Button>
                  ))}
                <div className='flex flex-wrap gap-4 border-t pt-4'>
                  {loggedIn && <UserNav />}
                  {!loggedIn && (
                    <>
                      <Link href='/signin' onClick={() => setIsOpen(false)}>
                        <Button variant='outline' className='w-full'>
                          Sign In
                        </Button>
                      </Link>
                      <Link href='/signup' onClick={() => setIsOpen(false)}>
                        <Button className='bg-primary hover:bg-primary/90 w-full text-white'>
                          Sign Up
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

// user logged in nav component
function UserNav() {
  const dispatch = useDispatch();
  return (
    <div className='flex items-center gap-8'>
      <div className='flex items-center gap-8'>
        <span className='text-primary cursor-pointer'>
          <ShoppingCart />
        </span>
        <span className='text-primary cursor-pointer'>
          <BellIcon />
        </span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <span className='relative cursor-pointer'>
            <Avatar>
              <AvatarImage
                src={
                  'https://www.profilebakery.com/wp-content/uploads/2023/04/Profile-Image-AI.jpg'
                }
                alt={'user_avatar'}
              />
              <AvatarFallback>UN</AvatarFallback>
            </Avatar>
            <span className='min-w-size-3.5 absolute -right-0.5 -bottom-1 size-3.5 rounded-full border-2 border-white bg-green-600'></span>
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='mt-5 w-56'>
          <DropdownMenuGroup>
            <DropdownMenuItem className={'px-2 py-3'}>
              <div className='flex items-center gap-2'>
                <span className='relative cursor-pointer rounded-full border'>
                  <Avatar>
                    <AvatarImage
                      src={
                        'https://www.profilebakery.com/wp-content/uploads/2023/04/Profile-Image-AI.jpg'
                      }
                      alt={'user_avatar'}
                    />
                    <AvatarFallback>UN</AvatarFallback>
                  </Avatar>
                  <span className='min-w-size-3.5 absolute -right-0.5 -bottom-1 size-3.5 rounded-full border-2 border-white bg-green-600'></span>
                </span>
                <span className='flex flex-col'>
                  <span>
                    <b>Lorem Ipsum</b>
                  </span>
                  <span>User</span>
                </span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem className={''}>
              <Link href={'/switch-accounts'} className='flex items-center gap-2 px-1 py-2'>
                <SwatchBook />
                <span>Switch Account</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem className={''}>
              <Link href={'/dashboard'} className='flex items-center gap-2 px-1 py-2'>
                <UserIcon />
                <span>Dashboard</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem className={'py-2 hover:!bg-transparent'}>
            <div
              className={
                'bg-destructive/80 hover:!bg-destructive w-full cursor-pointer rounded p-2 text-white hover:!text-white'
              }
            >
              <span
                className='flex items-center gap-2'
                onClick={() => {
                  dispatch(clearUser());
                }}
              >
                <LogOut stroke={2} className='text-white' />
                <span>Logout</span>
              </span>
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
