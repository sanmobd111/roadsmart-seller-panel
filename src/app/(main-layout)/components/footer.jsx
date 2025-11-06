import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import logoImg from '@/assets/logo.png';
import Image from 'next/image';

const footerLinks = [
  {
    name: 'Shop',
    links: [
      { href: '#', label: 'Parts' },
      { href: '#', label: 'Accessories' },
    ],
  },
  {
    name: 'Services',
    links: [
      { href: '#', label: 'Repairs' },
      { href: '#', label: 'Insurance' },
      { href: '#', label: 'Compliance' },
      { href: '#', label: 'Security' },
      { href: '#', label: 'Finance' },
      { href: '#', label: 'Hiring' },
    ],
  },
  {
    name: 'Company',
    links: [
      { href: '#', label: 'About us' },
      { href: '#', label: 'Policy' },
      { href: '#', label: 'Blog' },
      { href: '#', label: 'Press' },
    ],
  },
  {
    name: 'Service Providers',
    links: [
      { href: '#', label: 'Our products' },
      { href: '#', label: 'Join us' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className='mt-auto bg-[#f9f7f8] dark:bg-gray-900'>
      <div className='mx-auto container py-16 lg:py-20'>
        <div className='grid grid-cols-1 items-center gap-8 md:grid-cols-5'>
          {/* Logo and Social */}
          <div className='w-fit space-y-5'>
            <div className='flex items-center space-x-2'>
              <Link href='/' className='flex items-center space-x-2'>
                <Image
                  src={logoImg}
                  width={160}
                  height={60}
                  alt='logo'
                  className='object-contain'
                />
              </Link>
            </div>
            <div className='flex justify-between gap-4'>
              <Facebook className='text-primary h-6 w-6 cursor-pointer transition-all duration-300 hover:scale-105' />
              <Instagram className='text-primary h-6 w-6 cursor-pointer transition-all duration-300 hover:scale-105' />
              <Twitter className='text-primary h-6 w-6 cursor-pointer transition-all duration-300 hover:scale-105' />
              <Youtube className='text-primary h-6 w-6 cursor-pointer transition-all duration-300 hover:scale-105' />
            </div>
          </div>

          <div className='col-span-4 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4'>
            {
              /* Footer Links */
              footerLinks.map((section) => (
                <div key={section.name}>
                  <h3 className='mb-6 lg:mb-8 text-lg lg:text-xl font-bold'>{section.name}</h3>
                  <ul className='space-y-2'>
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className='text-paragraph hover:!text-primary transition-colors duration-300'
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            }
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='bg-primary text-white/90'>
        <div className='container mx-auto py-6'>
          <div className='flex flex-col items-center justify-between sm:flex-row'>
            <p className='text-sm'>Roadsmart © 2022 Roadsmart. All rights reserved.</p>
            <div className='mt-2 flex space-x-6 sm:mt-0'>
              <Link href='#' className='hover:underline hover:text-white'>
                Privacy
              </Link>
              <Link href='#' className='hover:underline hover:text-white'>
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
