'use client';

import redCar from '@/assets/images/redcar.svg';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import {
  Check,
  ChevronDownIcon,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Plus,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export function UpdatePolicyContent() {
  const [selectVehicleModal, setSelectVehicleModal] = React.useState(false);
  const [addVehicleModal, setAddVehicleModal] = React.useState(false);
  const [selectDriverModal, setSelectDriverModal] = React.useState(false);
  const [addDriverModal, setAddDriverModal] = React.useState(false);
  const [addVehicleStep, setAddVehicleStep] = React.useState(1);
  const [addDriverStep, setAddDriverStep] = React.useState(1);
  return (
    <div>
      <h2 className='text-heading text-lg font-bold'>Coverages</h2>
      {/* policy details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* first box  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[20px] bg-white px-8 dark:bg-gray-900'>
            {/* content  */}
            <Accordion type='single' collapsible className='w-full'>
              <AccordionItem value='item-1'>
                <AccordionTrigger
                  customIcon={
                    <ChevronDownIcon className='text-muted-foreground pointer-events-none mt-5 size-4 shrink-0 translate-y-0.5 transition-transform duration-200' />
                  }
                >
                  <div className='flex items-center gap-4'>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='65'
                        height='65'
                        viewBox='0 0 65 65'
                        fill='none'
                      >
                        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
                        <path
                          d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M24.7803 28H23.7646'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M42.0459 28H41.0303'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M32.9053 22.9219V24.9531'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M31.3818 24.9531H34.4287'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M26.8115 35.1094H29.8584'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M35.9521 35.1094H38.999'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </span>
                    <div className='flex flex-col gap-1'>
                      <h6 className='text-heading text-md font-semibold'>2004 Acura MDX</h6>
                      <p className='text-small text-sm'>Comprehensive</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>Description</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          {/* first box details in accordion content  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[20px] bg-white px-8 dark:bg-gray-900'>
            {/* content  */}
            <Accordion type='single' defaultValue='item-1' collapsible className='w-full'>
              <AccordionItem value='item-1'>
                <AccordionTrigger
                  customIcon={
                    <ChevronDownIcon className='text-muted-foreground pointer-events-none mt-5 size-4 shrink-0 translate-y-0.5 transition-transform duration-200' />
                  }
                >
                  <div className='flex items-center gap-4'>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='65'
                        height='65'
                        viewBox='0 0 65 65'
                        fill='none'
                      >
                        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
                        <path
                          d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M24.7803 28H23.7646'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M42.0459 28H41.0303'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M32.9053 22.9219V24.9531'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M31.3818 24.9531H34.4287'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M26.8115 35.1094H29.8584'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M35.9521 35.1094H38.999'
                          stroke='#CA2026'
                          strokeWidth='1.625'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </span>
                    <div className='flex flex-col gap-1'>
                      <h6 className='text-heading text-md font-semibold'>2004 Acura MDX</h6>
                      <p className='text-small text-sm'>Comprehensive</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className={'space-y-4'}>
                  {/* Comprehensive Coverage */}
                  <div className='rounded-xl border p-5'>
                    {/* head  */}
                    <div className='dark:border-b-input flex flex-wrap items-center justify-between gap-5 border-b border-b-[#BEBEBE] pb-3'>
                      <div className='flex items-center gap-2'>
                        <span>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='60'
                            height='51'
                            viewBox='0 0 60 51'
                            fill='none'
                          >
                            <rect y='0.90625' width='60' height='49.8195' rx='8' fill='#FCF2F2' />
                            <mask id='path-2-inside-1_2_30841' fill='white'>
                              <path d='M30.8242 26.3715V28.7748H31.5225V26.3715C31.4027 26.3688 31.2858 26.3672 31.1734 26.3672C31.0609 26.3672 30.944 26.3688 30.8242 26.3715Z' />
                            </mask>
                            <path
                              d='M30.8242 26.3715L30.7971 25.1445L29.597 25.1711V26.3715H30.8242ZM30.8242 28.7748H29.597V30.0021H30.8242V28.7748ZM31.5225 28.7748V30.0021H32.7497V28.7748H31.5225ZM31.5225 26.3715H32.7497V25.1711L31.5496 25.1445L31.5225 26.3715ZM30.8242 26.3715H29.597V28.7748H30.8242H32.0515V26.3715H30.8242ZM30.8242 28.7748V30.0021H31.5225V28.7748V27.5475H30.8242V28.7748ZM31.5225 28.7748H32.7497V26.3715H31.5225H30.2952V28.7748H31.5225ZM31.5225 26.3715L31.5496 25.1445C31.4239 25.1418 31.2974 25.1399 31.1734 25.1399V26.3672V27.5944C31.2741 27.5944 31.3816 27.5959 31.4953 27.5985L31.5225 26.3715ZM31.1734 26.3672V25.1399C31.0493 25.1399 30.9228 25.1418 30.7971 25.1445L30.8242 26.3715L30.8514 27.5985C30.9651 27.5959 31.0726 27.5944 31.1734 27.5944V26.3672Z'
                              fill='#CA2026'
                              mask='url(#path-2-inside-1_2_30841)'
                            />
                            <path
                              d='M31.1729 22.0977C31.6689 22.0978 32.2306 22.4271 32.7275 23.1689C33.0939 23.716 33.3882 24.4407 33.5537 25.2715C33.2221 25.2131 32.8854 25.1747 32.5801 25.1484C31.9568 25.0948 31.4057 25.0879 31.1729 25.0879C30.9402 25.0879 30.3883 25.0947 29.7646 25.1484C29.459 25.1748 29.1219 25.213 28.79 25.2715C28.9555 24.4406 29.2508 23.7161 29.6172 23.1689C30.1141 22.4269 30.6765 22.0977 31.1729 22.0977Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                            <path
                              d='M34.7773 22.8672C36.0063 23.4486 36.8838 24.303 37.2891 25.2539C37.0745 25.2138 36.8455 25.1878 36.6094 25.1787L36.4092 25.1748C36.1059 25.1664 35.8035 25.1942 35.5088 25.2568C35.3746 24.3837 35.1246 23.5734 34.7773 22.8672Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                            <path
                              d='M27.5664 22.8672C27.219 23.5733 26.9692 24.3838 26.835 25.2568C26.6048 25.208 26.3701 25.1805 26.1338 25.1748H25.9355C25.6289 25.1748 25.3296 25.2025 25.0547 25.2539C25.4598 24.3032 26.3375 23.4486 27.5664 22.8672Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                            <path
                              d='M28.0811 17.2764C27.9243 17.6708 27.8064 18.0794 27.7305 18.4971C27.6179 18.4817 27.5045 18.4718 27.3906 18.4688H27.2295C27.1019 18.4692 26.9757 18.477 26.8525 18.4893C27.1104 18.0347 27.5269 17.6151 28.0811 17.2764Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                            <mask id='path-8-inside-2_2_30841' fill='white'>
                              <path d='M31.5225 19.7468C31.4105 19.744 31.2942 19.7424 31.1734 19.7422C31.0526 19.742 30.9362 19.7435 30.8242 19.7468V20.819H31.5225V19.7468Z' />
                            </mask>
                            <path
                              d='M31.5225 19.7468H32.7497V18.5507L31.554 18.52L31.5225 19.7468ZM30.8242 19.7468L30.7879 18.5201L29.597 18.5554V19.7468H30.8242ZM30.8242 20.819H29.597V22.0462H30.8242V20.819ZM31.5225 20.819V22.0462H32.7497V20.819H31.5225ZM31.5225 19.7468L31.554 18.52C31.4315 18.5169 31.3054 18.5152 31.1756 18.515L31.1734 19.7422L31.1711 20.9695C31.2829 20.9697 31.3895 20.9711 31.491 20.9737L31.5225 19.7468ZM31.1734 19.7422L31.1756 18.515C31.0429 18.5147 30.9137 18.5164 30.7879 18.5201L30.8242 19.7468L30.8605 20.9736C30.9587 20.9707 31.0622 20.9693 31.1711 20.9695L31.1734 19.7422ZM30.8242 19.7468H29.597V20.819H30.8242H32.0515V19.7468H30.8242ZM30.8242 20.819V22.0462H31.5225V20.819V19.5917H30.8242V20.819ZM31.5225 20.819H32.7497V19.7468H31.5225H30.2952V20.819H31.5225Z'
                              fill='#CA2026'
                              mask='url(#path-8-inside-2_2_30841)'
                            />
                            <path
                              d='M31.1729 16.4648C31.405 16.4649 31.7446 16.6356 32.0898 17.1816C32.3149 17.5376 32.5048 18.0059 32.6367 18.5498C32.1522 18.4834 31.6621 18.4563 31.1719 18.4678C30.6816 18.4564 30.1915 18.4833 29.707 18.5498C29.839 18.0057 30.0308 17.5376 30.2559 17.1816C30.6012 16.6356 30.9407 16.4648 31.1729 16.4648Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                            <path
                              d='M34.2627 17.2764C34.8172 17.6151 35.2332 18.0347 35.4912 18.4893C35.3681 18.477 35.2418 18.4692 35.1143 18.4688H34.9541C34.8402 18.4718 34.7268 18.4817 34.6143 18.4971C34.5382 18.0792 34.4195 17.6709 34.2627 17.2764Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                            <path
                              d='M32.4678 33.0371H32.4668C32.1259 33.2383 31.7447 33.364 31.3506 33.4131C31.6494 33.3248 31.9411 33.2096 32.2197 33.0645L32.2188 33.0635L33.9297 32.1768L32.4678 33.0371ZM25.249 32.5537L26.2461 32.8145L26.1582 32.8027H26.1572C25.7897 32.7452 25.4147 32.7471 25.0479 32.8086L24.9883 32.4854L25.249 32.5537ZM25.6943 28.6211C26.3139 28.6208 26.9212 28.7757 27.4551 29.0664V29.0654L29.3398 30.0957C29.6163 30.2469 29.9251 30.3313 30.2402 30.3438C30.4766 30.3531 30.7128 30.3224 30.9375 30.252L31.1572 30.168L34.0254 28.8906C34.2269 28.8008 34.4559 28.778 34.6729 28.8252L34.7646 28.8496C34.9768 28.9166 35.1514 29.0463 35.2666 29.2109L35.3125 29.2842L35.3135 29.2852C35.316 29.2897 35.3171 29.2935 35.3174 29.2959L35.3164 29.3047C35.3145 29.3108 35.3055 29.3257 35.2822 29.3379L31.3184 31.3945H31.3174C30.6778 31.7266 29.9246 31.8145 29.2158 31.6367H29.2148L25.7461 30.7275L25.168 30.5762L25.001 31.1494L24.8428 31.6904L24.3291 28.8828C24.6885 28.7398 25.0715 28.6534 25.4629 28.6289L25.6943 28.6211ZM39.1104 28.4697L39.2393 28.4951C39.3666 28.5319 39.4752 28.5997 39.5566 28.6865L39.6289 28.7783L39.6299 28.7803C39.6333 28.7856 39.6342 28.79 39.6348 28.793V28.8018C39.6333 28.8076 39.6268 28.822 39.6055 28.835L36.833 30.4668C36.9123 30.3653 36.9831 30.2569 37.041 30.1406L37.1123 29.9785C37.2104 29.7246 37.2491 29.4557 37.2334 29.1895L38.7275 28.5283C38.8468 28.4757 38.9797 28.4558 39.1104 28.4697Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                            <path
                              d='M23.3291 34.1035L21.8086 34.3613L21.0137 30.0205L21.4199 29.9541L22.1084 29.8408L22.5352 29.7695L23.3291 34.1035Z'
                              stroke='#CA2026'
                              strokeWidth='1.22726'
                            />
                          </svg>
                        </span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading font-bold'>Comprehensive Coverage</h6>
                          <p className='text-small'>View Details</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    {/* content  */}
                    <div className='mt-3'>
                      <p className='text-small text-sm'>
                        Covers damages or loss sustained by your own vehicle from
                      </p>
                      <div className='mt-5 flex flex-wrap items-center gap-10 gap-y-5'>
                        {['Accidental damage', 'Fire', 'Theft damage'].map((item, index) => (
                          <p key={index} className='flex items-center gap-5'>
                            <span className='bg-primary inline-block size-2.5 rounded-full'></span>
                            <span className='text-paragraph font-semibold'>{item}</span>
                          </p>
                        ))}
                      </div>
                      <div className='mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 md:gap-x-8 lg:gap-x-15'>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            20000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Per person</span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10,0000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Per Event</span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10-20%
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Excess</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Third party libality */}
                  <div className='rounded-xl border p-5'>
                    {/* head  */}
                    <div className='dark:border-b-input flex flex-wrap items-center justify-between gap-5 border-b border-b-[#BEBEBE] pb-3'>
                      <div className='flex items-center gap-2'>
                        <span>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='60'
                            height='51'
                            viewBox='0 0 60 51'
                            fill='none'
                          >
                            <rect y='0.796875' width='60' height='49.7836' rx='8' fill='#FCF2F2' />
                            <path
                              d='M27.251 33.3519H23.3007C22.7342 33.3519 22.2734 32.8914 22.2734 32.3251V17.7534C22.2734 17.1871 22.7342 16.7266 23.3007 16.7266H32.2927C32.4475 16.7266 32.5759 16.8549 32.5759 17.0097C32.5759 17.1645 32.4475 17.2928 32.2927 17.2928H23.3007C23.0476 17.2928 22.8399 17.5004 22.8399 17.7534V32.3251C22.8399 32.578 23.0476 32.7857 23.3007 32.7857H27.251C27.4058 32.7857 27.5342 32.914 27.5342 33.0688C27.5342 33.2236 27.4058 33.3519 27.251 33.3519Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M34.0338 33.3563H29.8985C29.7436 33.3563 29.6152 33.228 29.6152 33.0732C29.6152 32.9184 29.7436 32.7901 29.8985 32.7901H34.0338C34.2906 32.7901 34.4983 32.5825 34.4983 32.3295V19.5019C34.4983 19.3471 34.6267 19.2188 34.7816 19.2188C34.9364 19.2188 35.0648 19.3471 35.0648 19.5019V32.3295C35.0648 32.8958 34.6041 33.3563 34.0338 33.3563Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M32.7678 34.6213H22.0234C21.4607 34.6213 21 34.1608 21 33.5983V19.0152C21 18.4527 21.4607 17.9922 22.0234 17.9922H22.5559C22.7108 17.9922 22.8392 18.1205 22.8392 18.2753C22.8392 18.4301 22.7108 18.5584 22.5559 18.5584H22.0234C21.7704 18.5584 21.5665 18.7623 21.5665 19.0152V33.5983C21.5665 33.8512 21.7704 34.0551 22.0234 34.0551H32.7678C33.0208 34.0551 33.2247 33.8512 33.2247 33.5983V33.066C33.2247 32.9112 33.3531 32.7829 33.508 32.7829C33.6628 32.7829 33.7912 32.9112 33.7912 33.066V33.5983C33.7912 34.1608 33.3305 34.6213 32.7678 34.6213Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M34.7818 19.7878H32.293C32.1382 19.7878 32.0098 19.6595 32.0098 19.5047V17.0169C32.0098 16.9037 32.0777 16.798 32.1835 16.7565C32.2892 16.7112 32.4101 16.7376 32.4932 16.8169L34.9819 19.3046C35.0612 19.3839 35.0877 19.5085 35.0423 19.6142C34.997 19.7199 34.8951 19.7878 34.7818 19.7878ZM32.5763 19.2216H34.0982L32.5763 17.7002V19.2216Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M37.8148 32.8082C37.7581 32.8082 37.7015 32.7931 37.6524 32.7592C37.1236 32.393 36.6289 32.393 36.104 32.7592C36.0171 32.8196 35.9038 32.8271 35.8132 32.778C35.7188 32.729 35.6621 32.6308 35.6621 32.5289V20.6412C35.6621 19.9693 36.2097 19.4219 36.8819 19.4219C37.5542 19.4219 38.1018 19.9693 38.1018 20.6412V32.5251C38.1018 32.6308 38.0451 32.7252 37.9507 32.7743C37.9054 32.7969 37.8601 32.8082 37.8148 32.8082ZM36.8782 31.9211C37.0972 31.9211 37.3162 31.9626 37.5315 32.0494V20.6412C37.5315 20.2826 37.2407 19.9881 36.8782 19.9881C36.5156 19.9881 36.2248 20.2788 36.2248 20.6412V32.0494C36.4401 31.9664 36.6591 31.9211 36.8782 31.9211Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M36.877 34.64C36.7713 34.64 36.6731 34.5796 36.624 34.4852L35.6874 32.6468C35.6156 32.5071 35.6723 32.3372 35.812 32.2655C35.9518 32.1938 36.1217 32.2504 36.1935 32.3901L36.877 33.734L37.5606 32.3901C37.6323 32.2504 37.8023 32.1938 37.942 32.2655C38.0817 32.3372 38.1384 32.5071 38.0666 32.6468L37.13 34.4852C37.0809 34.5796 36.9828 34.64 36.877 34.64Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M37.8143 22.1053C37.7539 22.1053 37.6934 22.0864 37.6443 22.0487C37.1232 21.6523 36.636 21.6523 36.1148 22.0487C35.9902 22.1431 35.8127 22.1204 35.7183 21.9958C35.6239 21.8713 35.6465 21.6938 35.7712 21.5995C36.4963 21.0521 37.2591 21.0483 37.9842 21.5995C38.1089 21.6938 38.1315 21.8713 38.0371 21.9958C37.9842 22.0638 37.8974 22.1053 37.8143 22.1053Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M38.8435 24.9129C38.6887 24.9129 38.5603 24.7846 38.5603 24.6298V22.6366H37.8125C37.6577 22.6366 37.5293 22.5082 37.5293 22.3534C37.5293 22.1987 37.6577 22.0703 37.8125 22.0703H38.8435C38.9984 22.0703 39.1268 22.1987 39.1268 22.3534V24.6298C39.1268 24.7884 38.9984 24.9129 38.8435 24.9129Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M26.7576 22.8588H24.3255C23.8761 22.8588 23.5098 22.4927 23.5098 22.0434V19.6123C23.5098 19.1631 23.8761 18.7969 24.3255 18.7969H26.7576C27.207 18.7969 27.5733 19.1631 27.5733 19.6123V22.0434C27.5733 22.4927 27.207 22.8588 26.7576 22.8588ZM24.3255 19.3631C24.1895 19.3631 24.0763 19.4764 24.0763 19.6123V22.0434C24.0763 22.1793 24.1895 22.2926 24.3255 22.2926H26.7576C26.8936 22.2926 27.0069 22.1793 27.0069 22.0434V19.6123C27.0069 19.4764 26.8936 19.3631 26.7576 19.3631H24.3255Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M25.1263 21.7915C25.0546 21.7915 24.9828 21.7651 24.9262 21.7085L24.3975 21.18C24.2842 21.0705 24.2842 20.8893 24.3975 20.7798C24.5108 20.6703 24.6883 20.6703 24.7978 20.7798L25.1263 21.1082L26.2858 19.9493C26.3953 19.8398 26.5766 19.8398 26.6861 19.9493C26.7956 20.0588 26.7956 20.24 26.6861 20.3495L25.3265 21.7085C25.2699 21.7651 25.1981 21.7915 25.1263 21.7915Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M26.7576 27.5854H24.3255C23.8761 27.5854 23.5098 27.2192 23.5098 26.77V24.3389C23.5098 23.8896 23.8761 23.5234 24.3255 23.5234H26.7576C27.207 23.5234 27.5733 23.8896 27.5733 24.3389V26.77C27.5733 27.2192 27.207 27.5854 26.7576 27.5854ZM24.3255 24.0897C24.1895 24.0897 24.0763 24.2029 24.0763 24.3389V26.77C24.0763 26.9059 24.1895 27.0191 24.3255 27.0191H26.7576C26.8936 27.0191 27.0069 26.9059 27.0069 26.77V24.3389C27.0069 24.2029 26.8936 24.0897 26.7576 24.0897H24.3255Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M25.1255 26.5181C25.0537 26.5181 24.982 26.4917 24.9253 26.435L24.3966 25.9065C24.2871 25.7971 24.2871 25.6158 24.3966 25.5064C24.5061 25.3969 24.6874 25.3969 24.7969 25.5064L25.1255 25.8348L26.2849 24.6759C26.3944 24.5664 26.5757 24.5664 26.6852 24.6759C26.7947 24.7853 26.7947 24.9665 26.6852 25.076L25.3256 26.435C25.269 26.4879 25.1972 26.5181 25.1255 26.5181Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M30.45 19.9022H28.252C28.0972 19.9022 27.9688 19.7738 27.9688 19.6191C27.9688 19.4643 28.0972 19.3359 28.252 19.3359H30.45C30.6048 19.3359 30.7332 19.4643 30.7332 19.6191C30.7332 19.7738 30.6048 19.9022 30.45 19.9022Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M31.4923 21.1053H28.252C28.0972 21.1053 27.9688 20.977 27.9688 20.8222C27.9688 20.6674 28.0972 20.5391 28.252 20.5391H31.4923C31.6471 20.5391 31.7755 20.6674 31.7755 20.8222C31.7755 20.977 31.6509 21.1053 31.4923 21.1053Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M32.5384 22.3163H28.252C28.0972 22.3163 27.9688 22.1879 27.9688 22.0331C27.9688 21.8784 28.0972 21.75 28.252 21.75H32.5384C32.6932 21.75 32.8216 21.8784 32.8216 22.0331C32.8216 22.1879 32.6932 22.3163 32.5384 22.3163Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M30.45 24.6209H28.252C28.0972 24.6209 27.9688 24.4926 27.9688 24.3378C27.9688 24.183 28.0972 24.0547 28.252 24.0547H30.45C30.6048 24.0547 30.7332 24.183 30.7332 24.3378C30.7332 24.4926 30.6048 24.6209 30.45 24.6209Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M31.4923 25.8319H28.252C28.0972 25.8319 27.9688 25.7035 27.9688 25.5488C27.9688 25.394 28.0972 25.2656 28.252 25.2656H31.4923C31.6471 25.2656 31.7755 25.394 31.7755 25.5488C31.7755 25.7035 31.6509 25.8319 31.4923 25.8319Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M32.5384 27.0506H28.252C28.0972 27.0506 27.9688 26.9223 27.9688 26.7675C27.9688 26.6127 28.0972 26.4844 28.252 26.4844H32.5384C32.6932 26.4844 32.8216 26.6127 32.8216 26.7675C32.8216 26.9223 32.6932 27.0506 32.5384 27.0506Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M28.5792 34.6169C28.5187 34.6169 28.4621 34.598 28.413 34.5603C27.8729 34.1676 27.4084 33.7184 27.027 33.2352C26.8835 33.054 26.7513 32.869 26.6418 32.6916C26.1093 31.8535 25.8336 30.9551 25.8223 30.0226C25.8223 29.9471 25.8525 29.8754 25.9053 29.8188C25.9507 29.7735 26.0073 29.7471 26.0677 29.7357C26.9703 29.4262 27.6766 29.1279 28.3752 28.6108C28.3866 28.6032 28.3979 28.5957 28.413 28.5881C28.4243 28.5806 28.4394 28.5692 28.4545 28.5617C28.5489 28.5126 28.666 28.5239 28.7529 28.5881C29.3987 29.0713 30.3692 29.445 31.0679 29.6753C31.185 29.7131 31.2643 29.8226 31.2643 29.9434V30.083C31.2454 31.1967 30.8527 32.2839 30.1275 33.2314C29.7423 33.7335 29.2778 34.179 28.7491 34.5603C28.6962 34.598 28.6358 34.6169 28.5792 34.6169ZM26.3963 30.2227C26.4416 30.9777 26.6871 31.7063 27.1214 32.3934C27.2196 32.5557 27.3367 32.718 27.4688 32.8879C27.7785 33.2843 28.1524 33.6505 28.5792 33.9827C28.9946 33.6618 29.3609 33.2956 29.6706 32.8917C30.305 32.0612 30.66 31.1174 30.6903 30.1548C30.0331 29.932 29.2061 29.596 28.5754 29.1695C27.9032 29.6376 27.2271 29.932 26.3963 30.2227Z'
                              fill='#CA2026'
                            />
                            <path
                              d='M28.1997 32.4661C28.128 32.4661 28.0562 32.4397 28.0034 32.3868L27.4331 31.8356C27.3198 31.7262 27.316 31.5487 27.4255 31.4355C27.5351 31.3222 27.7126 31.3222 27.8259 31.4279L28.1997 31.7903L29.2572 30.7673C29.3705 30.6578 29.548 30.6616 29.6575 30.7749C29.767 30.8881 29.7632 31.0655 29.6499 31.175L28.3961 32.3906C28.3432 32.4397 28.2715 32.4661 28.1997 32.4661Z'
                              fill='#CA2026'
                            />
                          </svg>
                        </span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading font-bold'>Third party libality</h6>
                          <p className='text-small'>View Details</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    {/* content  */}
                    <div className='mt-3'>
                      <h3 className='text-paragraph font-bold'>Combined Single Limit</h3>
                      <div className='mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 md:gap-x-8 lg:gap-x-15'>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            20000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Per person</span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10,0000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Per Event</span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10-20%
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Excess</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Act only cover */}
                  <div className='rounded-xl border p-5'>
                    {/* head  */}
                    <div className='dark:border-b-input flex flex-wrap items-center justify-between gap-5 border-b border-b-[#BEBEBE] pb-3'>
                      <div className='flex items-center gap-2'>
                        <span>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='60'
                            height='51'
                            viewBox='0 0 60 51'
                            fill='none'
                          >
                            <rect y='0.828125' width='60' height='49.7836' rx='8' fill='#FCF2F2' />
                            <path
                              d='M40.4602 24.2762C39.9299 22.1358 38.7328 20.2175 37.0403 18.796C35.3479 17.3745 33.2471 16.5229 31.0387 16.3631V15.5479C31.0387 15.3405 30.956 15.1415 30.8086 14.9948C30.6613 14.848 30.4614 14.7656 30.253 14.7656C30.0446 14.7656 29.8448 14.848 29.6974 14.9948C29.5501 15.1415 29.4673 15.3405 29.4673 15.5479V16.3631C27.259 16.5229 25.1581 17.3745 23.4657 18.796C21.7733 20.2175 20.5761 22.1358 20.0458 24.2762C19.9763 24.5563 19.9861 24.85 20.0741 25.1249C20.1622 25.3997 20.3251 25.6448 20.5447 25.833C20.759 26.0211 21.0215 26.1462 21.3031 26.1943C21.5846 26.2424 21.874 26.2115 22.1389 26.1053C22.6589 25.9097 23.2112 25.8132 23.7669 25.8205C24.5464 25.7813 25.3178 25.9931 25.9669 26.4244C26.2613 26.6656 26.6307 26.7975 27.0119 26.7975C27.3932 26.7975 27.7626 26.6656 28.0569 26.4244C28.4761 26.13 28.962 25.9437 29.4712 25.8823V34.3234C29.4712 34.9459 29.7196 35.5428 30.1616 35.983C30.6037 36.4231 31.2032 36.6704 31.8284 36.6704C32.4535 36.6704 33.0531 36.4231 33.4951 35.983C33.9372 35.5428 34.1855 34.9459 34.1855 34.3234C34.1855 34.116 34.1027 33.917 33.9554 33.7703C33.808 33.6236 33.6082 33.5411 33.3998 33.5411C33.1914 33.5411 32.9916 33.6236 32.8442 33.7703C32.6969 33.917 32.6141 34.116 32.6141 34.3234C32.6141 34.5309 32.5313 34.7299 32.384 34.8766C32.2366 35.0233 32.0368 35.1058 31.8284 35.1058C31.62 35.1058 31.4201 35.0233 31.2728 34.8766C31.1254 34.7299 31.0427 34.5309 31.0427 34.3234V25.8831C31.5518 25.9441 32.0378 26.1302 32.4569 26.4244C32.7514 26.6655 33.1208 26.7973 33.502 26.7973C33.8831 26.7973 34.2525 26.6655 34.547 26.4244C35.196 25.9927 35.9674 25.7806 36.747 25.8197C37.3025 25.8123 37.8545 25.9089 38.3742 26.1045C38.6392 26.2108 38.9288 26.2417 39.2105 26.1936C39.4921 26.1455 39.7548 26.0204 39.9692 25.8322C40.1872 25.6432 40.3485 25.3978 40.4352 25.1232C40.5219 24.8486 40.5305 24.5554 40.4602 24.2762ZM21.5709 24.6541C21.9693 23.0482 22.8105 21.5851 23.9996 20.4299C25.1887 19.2747 26.6783 18.4733 28.3005 18.1163C27.8799 18.6738 27.5097 19.2673 27.1942 19.8898C26.4491 21.374 26.021 22.996 25.9371 24.6533C25.246 24.3872 24.511 24.2524 23.7701 24.2559C23.0181 24.2466 22.2714 24.3818 21.5709 24.6541ZM30.253 24.2559C29.2898 24.2381 28.3388 24.4725 27.4952 24.9357C27.5425 23.426 27.9178 21.9445 28.5952 20.5931C29.0339 19.7319 29.592 18.9363 30.253 18.2297C30.9134 18.9366 31.4707 19.7325 31.9085 20.5939C32.5868 21.9448 32.9629 23.4261 33.0109 24.9357C32.1673 24.4723 31.2163 24.2379 30.253 24.2559ZM36.7391 24.2559C35.9981 24.2523 35.263 24.3874 34.5721 24.6541C34.4883 22.9968 34.0602 21.3748 33.3149 19.8906C32.9995 19.2671 32.629 18.6728 32.2079 18.1147C33.8313 18.4737 35.3223 19.2755 36.514 20.4305C37.7056 21.5854 38.5507 23.0479 38.9548 24.6541C38.2481 24.3833 37.4963 24.2482 36.7391 24.2559Z'
                              fill='#CA2026'
                            />
                          </svg>
                        </span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading font-bold'>Act only cover</h6>
                          <p className='text-small'>View Details</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    {/* content  */}
                    <div className='mt-3'>
                      <h3 className='text-paragraph font-bold'>Bodily Injury Limit</h3>
                      <div className='mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 md:gap-x-8 lg:gap-x-15'>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            20000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Per person</span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10,0000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Per Event</span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10-20%
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Excess</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Third party fire and theft */}
                  <div className='rounded-xl border p-5'>
                    {/* head  */}
                    <div className='dark:border-b-input flex flex-wrap items-center justify-between gap-5 border-b border-b-[#BEBEBE] pb-3'>
                      <div className='flex items-center gap-2'>
                        <span>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='60'
                            height='50'
                            viewBox='0 0 60 50'
                            fill='none'
                          >
                            <rect width='60' height='50' rx='8' fill='#FCF2F2' />
                            <path
                              d='M41 31.7344C41 29.3209 38.9917 27.3736 36.5579 27.4727C36.3172 27.0591 36.0425 26.6665 35.7358 26.2981L36.1139 26.0461C36.5143 25.7793 36.5004 25.185 36.0876 24.9373L33.0323 23.1041C33.1505 22.5464 33.125 22.2742 33.125 20.9099L34.996 20.2083C35.2931 20.0969 35.4679 19.7889 35.4113 19.4767C35.3547 19.1645 35.0829 18.9375 34.7656 18.9375H33.0247L32.5956 16.3634C32.464 15.5734 31.7873 15 30.9864 15C30.6359 15 30.592 15.0432 28.8594 15.6208C27.164 15.0556 27.0861 15 26.7323 15C25.9315 15 25.2547 15.5734 25.1232 16.3633L24.6941 18.9375H22.9531C22.6359 18.9375 22.364 19.1645 22.3074 19.4767C22.2508 19.7889 22.4256 20.0968 22.7227 20.2082L24.5937 20.9098C24.5937 22.2956 24.5697 22.5532 24.6864 23.1041L21.6311 24.9373C21.2187 25.1847 21.2041 25.779 21.6047 26.046L21.9826 26.2979C20.6991 27.8364 20 29.7565 20 31.7844V35.3437C20 35.7062 20.2938 36 20.6562 36C21.0187 36 21.3125 35.7062 21.3125 35.3437V31.7844C21.3125 30.0197 21.9371 28.3513 23.0818 27.0307L24.0758 27.6934L23.0224 29.8003C22.896 30.0529 22.9455 30.3581 23.1453 30.5578L28.3953 35.8078C28.6515 36.064 29.067 36.0642 29.3233 35.8078L32.5527 32.5784C32.7186 33.4017 33.1224 34.1398 33.6889 34.7179C33.7179 34.7509 33.7159 34.7492 33.7507 34.7797C34.5845 35.5967 35.7356 36.0618 36.973 35.9932C37.0674 36.0061 37.1635 36.0011 37.268 35.9667C39.3691 35.7032 41 33.9057 41 31.7344ZM34.2355 33.3052C33.0124 31.3664 34.3973 28.7812 36.7344 28.7812C37.3114 28.7812 37.8499 28.9482 38.3052 29.2355L34.2355 33.3052ZM35.19 27.7581C34.7622 27.9249 34.3677 28.1586 34.0195 28.4466L33.6429 27.6934L34.6365 27.031C34.8364 27.2621 35.0212 27.5048 35.19 27.7581ZM34.523 25.5291C34.3298 25.6579 32.9062 26.607 32.4328 26.9227C32.1575 27.1064 32.0619 27.4662 32.2099 27.7622L33.0892 29.5209C32.8737 29.8745 32.7082 30.2616 32.6025 30.6725L29.7576 33.5174L30.9414 25.9405C31.6113 25.5643 32.17 25.0126 32.5545 24.348L34.523 25.5291ZM28.1823 26.4304C28.6189 26.5004 29.0748 26.5043 29.5364 26.4304L28.8594 30.7642L28.1823 26.4304ZM26.4178 16.5791C26.4435 16.4246 26.5758 16.3125 26.7323 16.3125C26.8063 16.3125 26.6661 16.2731 28.6518 16.9351C28.7865 16.98 28.9322 16.98 29.0669 16.9351L30.8861 16.3287C31.0681 16.2676 31.2681 16.3822 31.3009 16.5791C31.8637 19.9555 31.8133 19.7947 31.9232 19.9587C28.5126 21.2376 29.2026 21.2363 25.7955 19.9587C25.9065 19.793 25.8562 19.948 26.4178 16.5791ZM28.8594 22.2187C29.8211 22.2187 30.3357 21.9557 31.8125 21.402V22.2187C31.8125 23.8471 30.4877 25.1719 28.8594 25.1719C27.231 25.1719 25.9062 23.8471 25.9062 22.2187V21.402C27.3856 21.9567 27.899 22.2187 28.8594 22.2187ZM25.2859 26.9227C23.6825 25.8538 27.4091 28.3383 23.1956 25.5292L25.1643 24.348C25.5487 25.0126 26.1074 25.5643 26.7773 25.9405L27.9611 33.5174L24.4079 29.9642L25.5088 27.7622C25.6568 27.4662 25.5613 27.1063 25.2859 26.9227ZM36.7344 34.6875C36.1573 34.6875 35.6188 34.5205 35.1635 34.2332L39.2333 30.1635C40.4563 32.1023 39.0714 34.6875 36.7344 34.6875Z'
                              fill='#CA2026'
                            />
                          </svg>
                        </span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading font-bold'>Third party fire and theft</h6>
                          <p className='text-small'>View Details</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    {/* content  */}
                    <div className='mt-3'>
                      <div className='mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 md:gap-x-8 lg:gap-x-15'>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            20000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>
                            Property damage limit
                          </span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10,0000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>
                            Combined single limit
                          </span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10,0000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>
                            Bodily Injury limit
                          </span>
                        </div>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            10-20%
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Excess</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Courtesy vehicle */}
                  <div className='rounded-xl border p-5'>
                    {/* head  */}
                    <div className='dark:border-b-input flex flex-wrap items-center justify-between gap-5 border-b border-b-[#BEBEBE] pb-3'>
                      <div className='flex items-center gap-2'>
                        <span>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='60'
                            height='50'
                            viewBox='0 0 60 50'
                            fill='none'
                          >
                            <rect width='60' height='50' rx='8' fill='#FCF2F2' />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M36.3409 28.689H23.6605C23.4917 28.689 23.3547 28.5522 23.3547 28.3834C23.3547 28.2145 23.4916 28.0777 23.6603 28.0777H36.3409C36.5096 28.0777 36.6463 28.2145 36.6463 28.3834C36.6463 28.5521 36.5094 28.689 36.3409 28.689ZM42.5966 28.689H40.4858C40.317 28.689 40.1801 28.5522 40.1801 28.3834C40.1803 28.2145 40.3169 28.0777 40.4857 28.0777L42.5966 28.0777C43.1395 28.0777 43.3166 27.5853 43.3694 27.1723C43.5083 26.0801 42.8715 24.6032 41.8419 24.3361C41.4631 24.2376 40.7353 24.1145 39.9649 23.984C37.9949 23.6502 36.566 23.3889 36.1222 23.0612C32.3058 20.243 25.5348 19.7957 21.633 22.1038C21.5052 22.1812 18.5334 23.9693 16.9359 24.3106C16.7687 24.7883 16.3158 26.3665 16.9225 28.0777L19.5161 28.0776C19.6846 28.0776 19.8215 28.2145 19.8215 28.3834C19.8216 28.5521 19.6846 28.689 19.5159 28.689H16.7114C16.5864 28.689 16.4743 28.6129 16.4278 28.4968C15.483 26.1355 16.3921 24.008 16.4316 23.9186C16.4738 23.8226 16.5621 23.7548 16.6659 23.7391C18.0892 23.5237 21.2872 21.5986 21.3197 21.5791C23.3562 20.3743 26.0977 19.8303 29.0406 20.0464C31.8832 20.2549 34.596 21.1745 36.4858 22.5695C36.8464 22.8358 38.7844 23.1641 40.0667 23.3813C40.8851 23.5198 41.591 23.6394 41.9953 23.7444C43.2492 24.0696 43.9988 25.5566 44 26.8515V26.8588C43.9998 26.9916 43.9918 27.1224 43.9756 27.2497C43.8605 28.1509 43.3445 28.689 42.5966 28.689Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M21.6244 23.3944H34.6191C32.8601 22.3839 30.5167 21.7658 28.1443 21.7091C25.8471 21.6543 23.7388 22.1292 22.2043 23.0461L22.1604 23.0727C21.9962 23.1719 21.8165 23.2804 21.6244 23.3944ZM35.6483 24.0057H20.4617C20.3218 24.0057 20.1993 23.9102 20.1655 23.7741C20.1313 23.638 20.1942 23.4963 20.3183 23.4303C20.9003 23.12 21.4236 22.8037 21.8439 22.5495L21.89 22.522C23.5232 21.546 25.7483 21.0411 28.159 21.0981C31.0582 21.1672 33.9257 22.048 35.8302 23.4541C35.936 23.5325 35.9798 23.6703 35.9384 23.7956C35.8979 23.9209 35.7805 24.0057 35.6483 24.0057Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M28.1494 24.0093C27.9807 24.0093 27.8438 23.8724 27.8438 23.7036L27.8439 21.4071C27.8439 21.2384 27.9806 21.1016 28.1493 21.1016C28.3182 21.1016 28.455 21.2384 28.455 21.4071L28.4552 23.7036C28.4552 23.8724 28.318 24.0093 28.1494 24.0093Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M30.6713 25.0957H29.4131C29.2444 25.0957 29.1074 24.9588 29.1074 24.79C29.1074 24.6212 29.2443 24.4844 29.413 24.4844H30.6713C30.8401 24.4844 30.9768 24.6212 30.9768 24.79C30.977 24.9587 30.84 25.0957 30.6713 25.0957Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M23.1399 25.0957H21.8818C21.713 25.0957 21.5762 24.9588 21.5762 24.79C21.5764 24.6212 21.713 24.4844 21.8818 24.4844H23.1399C23.3087 24.4844 23.4456 24.6212 23.4456 24.79C23.4456 24.9587 23.3086 25.0957 23.1399 25.0957Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M38.4135 26.619C37.4392 26.619 36.6464 27.4115 36.6464 28.3858C36.6465 29.3599 37.4391 30.1524 38.4133 30.1524C39.3876 30.1523 40.1802 29.3599 40.1802 28.3858C40.1804 27.4115 39.3875 26.619 38.4135 26.619ZM38.4135 30.7636C37.1023 30.7636 36.0352 29.697 36.0352 28.3858C36.0353 27.0745 37.1023 26.0078 38.4133 26.0078C39.7243 26.0078 40.7914 27.0745 40.7914 28.3858C40.7915 29.6969 39.7243 30.7637 38.4135 30.7636Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M38.412 27.7675C38.0719 27.7675 37.7948 28.0444 37.7948 28.3846C37.7951 28.7247 38.0718 29.0016 38.4118 29.0016C38.7521 29.0016 39.0288 28.7248 39.0288 28.3846C39.0288 28.0444 38.7518 27.7675 38.412 27.7675ZM38.412 29.6129C37.7344 29.6129 37.1836 29.0618 37.1836 28.3846C37.1837 27.7073 37.7344 27.1563 38.4118 27.1563C39.0893 27.1562 39.64 27.7073 39.64 28.3846C39.6403 29.0618 39.0892 29.6129 38.412 29.6129Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M21.5887 26.619C20.6145 26.619 19.8222 27.4115 19.8222 28.3858C19.8223 29.3599 20.6143 30.1524 21.5885 30.1524C22.5629 30.1523 23.3554 29.3599 23.3554 28.3858C23.3554 27.4115 22.5627 26.619 21.5887 26.619ZM21.5887 30.7636C20.2776 30.7636 19.2109 29.697 19.2109 28.3858C19.2111 27.0745 20.2774 26.0078 21.5885 26.0078C22.9004 26.0078 23.9667 27.0745 23.9667 28.3858C23.9669 29.6969 22.9001 30.7637 21.5887 30.7636Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M21.5879 27.7675C21.2478 27.7675 20.9707 28.0444 20.9707 28.3846C20.9707 28.7247 21.2476 29.0016 21.5876 29.0016C21.9286 29.0016 22.2046 28.7248 22.2046 28.3846C22.2048 28.0444 21.9284 27.7675 21.5879 27.7675ZM21.5879 29.6129C20.9111 29.6129 20.3594 29.0618 20.3594 28.3846C20.3596 27.7073 20.9109 27.1563 21.5876 27.1563C22.2652 27.1562 22.8159 27.7073 22.8159 28.3846C22.8159 29.0618 22.2651 29.6129 21.5879 29.6129Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M42.6023 26.085C42.3258 26.085 42.0615 26.0253 41.8094 25.906C40.7189 25.3888 40.3074 23.9251 40.2902 23.863C40.2456 23.7001 40.3418 23.5321 40.5047 23.4875C40.6674 23.4428 40.8352 23.5388 40.8797 23.7013C40.8834 23.7137 41.2364 24.9593 42.073 25.3545C42.4423 25.5285 42.8485 25.5121 43.3172 25.3039C43.4713 25.2353 43.6521 25.3048 43.7202 25.4591C43.7891 25.6132 43.7196 25.7939 43.5655 25.8625C43.232 26.0107 42.9102 26.085 42.6023 26.085Z'
                              fill='#CA2026'
                            />
                            <path
                              fillRule='evenodd'
                              clipRule='evenodd'
                              d='M16.34 25.9051C16.1861 25.9051 16.0534 25.7885 16.0369 25.6316C16.0191 25.4637 16.1406 25.3133 16.3088 25.2956C16.9761 25.225 17.4427 25.0089 17.6955 24.653C18.0204 24.1955 17.8929 23.6321 17.8916 23.6265C17.8528 23.4629 17.9534 23.298 18.1171 23.2586C18.2809 23.2193 18.445 23.3183 18.4851 23.4816C18.4935 23.5151 18.6824 24.3105 18.1998 24.9988C17.8422 25.5089 17.2269 25.8132 16.3724 25.9034C16.3618 25.9045 16.3507 25.9051 16.34 25.9051Z'
                              fill='#CA2026'
                            />
                          </svg>
                        </span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading font-bold'>Courtesy vehicle</h6>
                          <p className='text-small'>View Details</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    {/* content  */}
                    <div className='mt-3'>
                      <div className='mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 md:gap-x-8 lg:gap-x-15'>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            50$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>
                            Per day for max of 21 days
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Wind-shield Cover */}
                  <div className='rounded-xl border p-5'>
                    {/* head  */}
                    <div className='dark:border-b-input flex flex-wrap items-center justify-between gap-5 border-b border-b-[#BEBEBE] pb-3'>
                      <div className='flex items-center gap-2'>
                        <span>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='60'
                            height='50'
                            viewBox='0 0 60 50'
                            fill='none'
                          >
                            <rect width='60' height='50' rx='8' fill='#FCF2F2' />
                            <path
                              d='M46.8864 29.3496C46.4839 27.9386 46.0818 26.5273 45.6798 25.1164L44.8197 22.0974C44.3496 20.4473 43.8793 18.7963 43.4074 17.1449C43.0408 15.862 41.898 15 40.5637 15H20.4347C19.0995 15 17.9564 15.8628 17.5904 17.147L15.3408 25.0443C14.9319 26.4795 14.5229 27.9149 14.1136 29.35C13.6671 30.9157 14.577 32.5548 16.1418 33.0039C21.3992 34.5126 26.0948 35.2461 30.4968 35.2461C34.8991 35.2461 39.5966 34.5126 44.8577 33.0037C46.423 32.5547 47.333 30.9155 46.8864 29.3496ZM44.3245 31.1444C40.9872 32.1016 37.8921 32.736 34.9659 33.0589L39.4378 28.5871C39.8155 28.2095 39.8155 27.5971 39.4378 27.2194C39.0602 26.8418 38.4478 26.8418 38.0701 27.2194L32.0537 33.2357C32.039 33.2504 32.026 33.2661 32.0124 33.2815C31.5027 33.3015 30.9975 33.3119 30.4969 33.3119C28.4528 33.3119 26.3374 33.1449 24.1221 32.8075L28.9463 27.9832C29.324 27.6056 29.324 26.9932 28.9463 26.6155C28.5687 26.2379 27.9563 26.2379 27.5786 26.6155L21.7962 32.398C20.1501 32.0701 18.4469 31.6531 16.6755 31.1447C16.1342 30.9894 15.8193 30.4222 15.9738 29.8805C16.3832 28.4452 16.7922 27.0098 17.2011 25.5744L19.4508 17.6771C19.5794 17.2259 19.9656 16.9343 20.4349 16.9343H29.533V18.8711H27.9887C27.4546 18.8711 27.0216 19.3041 27.0216 19.8382C27.0216 20.3723 27.4546 20.8053 27.9887 20.8053H33.0116C33.5457 20.8053 33.9787 20.3723 33.9787 19.8382C33.9787 19.3041 33.5457 18.8711 33.0116 18.8711H31.4672V16.9343H40.5636C41.0325 16.9343 41.4187 17.2256 41.5475 17.6764C42.0193 19.3272 42.4895 20.9778 42.9594 22.6273L43.8196 25.6464C44.2216 27.0575 44.6238 28.469 45.0263 29.8802C45.1808 30.422 44.866 30.9891 44.3245 31.1444Z'
                              fill='#CA2026'
                            />
                          </svg>
                        </span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading font-bold'>Wind-shield Cover</h6>
                          <p className='text-small'>View Details</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    {/* content  */}
                    <div className='mt-3'>
                      <div className='mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 md:gap-x-8 lg:gap-x-15'>
                        <div className='flex items-center gap-4'>
                          <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                            3000$
                          </span>
                          <span className='text-paragraph text-xs font-semibold'>Limit</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          {/* 3rd box  */}
          <div className='border-primary flex items-center justify-between rounded-[25px] border p-8'>
            <div className='flex flex-col gap-1.5'>
              <span className='text-heading text-xm font-semibold'>Coverage limit</span>
              <span className='text-primary font-bold'>$15,000</span>
            </div>
            <div className='flex flex-col gap-1.5'>
              <span className='text-heading text-xm font-semibold'>Premium</span>
              <span className='text-primary font-bold'>$500</span>
            </div>
          </div>
          {/* Vehicle  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-5 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Vehicles</h6>
              <Button variant={'ghost'} onClick={() => setSelectVehicleModal(true)}>
                Add Vehicles
              </Button>
            </div>
            {/* content  */}
            <div className='flex flex-wrap items-center justify-between gap-5'>
              <div className={cn('flex items-center gap-4 py-4')}>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='65'
                    height='65'
                    viewBox='0 0 65 65'
                    fill='none'
                  >
                    <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
                    <path
                      d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M24.7803 28H23.7646'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M42.0459 28H41.0303'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M32.9053 22.9219V24.9531'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M31.3818 24.9531H34.4287'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M26.8115 35.1094H29.8584'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M35.9521 35.1094H38.999'
                      stroke='#CA2026'
                      strokeWidth='1.625'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <div className='flex flex-col gap-1'>
                  <h6 className='text-heading text-md font-semibold'>2004 Acura MDX</h6>
                  <p className='text-small flex items-center gap-4 text-sm'>
                    <span>Personal Use</span> <span className='font-semibold'>BCB1569ZM</span>
                  </p>
                </div>
              </div>
              <Button variant={'ghost'}>Remove Vehicle</Button>
            </div>
          </div>
          {/* Drivers  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-5 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Drivers</h6>
              <Button variant={'ghost'} onClick={() => setSelectDriverModal(true)}>
                Add Driver
              </Button>
            </div>
            {/* content  */}
            <div className='flex flex-wrap items-center justify-between gap-5'>
              <div className={cn('flex items-center gap-4 py-4')}>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='65'
                    height='65'
                    viewBox='0 0 65 65'
                    fill='none'
                  >
                    <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
                    <path
                      d='M42.4609 34.8289L40.4298 29.8052C39.9025 28.5011 38.653 27.6585 37.2463 27.6585H36.0429C36.9236 26.7384 37.4655 25.4914 37.4655 24.1202C37.4655 21.297 35.1686 19 32.3452 19C29.5219 19 27.2249 21.297 27.2249 24.1203C27.2249 25.4915 27.7668 26.7385 28.6476 27.6585H27.4441C26.0375 27.6585 24.7879 28.5012 24.2606 29.8053L22.2295 34.8289C21.7208 36.087 22.076 37.5203 23.1133 38.3954L25.9032 40.7487C26.5181 43.7419 29.1727 46 32.3452 46C35.5179 46 38.1729 43.7418 38.7876 40.7483L41.5771 38.3953C42.6144 37.5203 42.9696 36.087 42.4609 34.8289ZM28.807 24.1203C28.807 22.1693 30.3942 20.582 32.3452 20.582C34.2963 20.582 35.8835 22.1693 35.8835 24.1203C35.8835 26.0713 34.2963 27.6585 32.3452 27.6585C30.3942 27.6585 28.807 26.0713 28.807 24.1203ZM27.6998 41.2558L28.4246 41.3746L28.8026 40.2142H30.0132C30.2591 40.9369 30.8315 41.5094 31.5542 41.7551V44.3541C29.7942 44.0727 28.3385 42.8694 27.6998 41.2558ZM28.9774 35.738C29.8661 34.925 31.0487 34.4283 32.3452 34.4283C33.6417 34.4283 34.8238 34.9253 35.7125 35.7382L34.539 36.0739L35.3725 38.6322H34.6773C34.3469 37.661 33.4267 36.9601 32.3452 36.9601C31.2638 36.9601 30.3435 37.661 30.0132 38.6322H29.318L30.1514 36.0739L28.9774 35.738ZM32.3452 40.3042C31.8594 40.3042 31.4642 39.909 31.4642 39.4232C31.4642 38.9374 31.8594 38.5421 32.3452 38.5421C32.831 38.5421 33.2263 38.9374 33.2263 39.4232C33.2263 39.909 32.831 40.3042 32.3452 40.3042ZM33.1363 44.3541V41.7551C33.8589 41.5094 34.4314 40.9369 34.6773 40.2142H35.8878L36.2658 41.3746L36.9901 41.2559C36.3513 42.8693 34.8962 44.0727 33.1363 44.3541ZM40.557 37.186L37.7878 39.522L37.3495 39.5938L36.5513 37.1436L37.2219 36.9518L38.1091 36.9764L38.1529 35.395L37.5263 35.3776C36.3216 33.838 34.4472 32.8463 32.3452 32.8463C30.2432 32.8463 28.3693 33.8381 27.1645 35.3776L26.5375 35.395L26.5813 36.9764L27.4685 36.9518L28.139 37.1436L27.3409 39.5938L26.9026 39.522L24.1333 37.186C23.6202 36.7532 23.4445 36.0442 23.6961 35.4218L25.7272 30.3982C26.0116 29.6949 26.6855 29.2405 27.4441 29.2405H37.2463C38.0048 29.2405 38.6787 29.6949 38.9631 30.3982L40.9942 35.4219C41.2459 36.0442 41.0701 36.7532 40.557 37.186Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
                <div className='flex flex-col gap-1'>
                  <h6 className='text-heading text-md font-semibold'>Martin Smith</h6>
                  <p className='text-small text-sm'>38 year old male, currently insured</p>
                </div>
              </div>
              <Button variant={'ghost'}>Remove Driver</Button>
            </div>
          </div>
          {/* Documents  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Documents</h6>
              <Button variant={'ghost'}>Add Document</Button>
            </div>
            {/* content  */}
            <div>
              {documents.map((item, index) => (
                <div
                  key={item.id}
                  className={cn(
                    'flex flex-wrap items-center justify-between gap-4 py-4',
                    index !== 0 && 'border-t',
                  )}
                >
                  <div className='flex items-center gap-4'>
                    <span>{item.icon}</span>
                    <h6 className='text-heading text-md font-semibold'>{item.name}</h6>
                    <span className='cursor-pointer'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='20'
                        height='6'
                        viewBox='0 0 20 6'
                        fill='none'
                      >
                        <path
                          d='M3 1C1.9 1 1 1.9 1 3C1 4.1 1.9 5 3 5C4.1 5 5 4.1 5 3C5 1.9 4.1 1 3 1Z'
                          stroke='#BEBEBE'
                          strokeWidth='1.5'
                        />
                        <path
                          d='M17 1C15.9 1 15 1.9 15 3C15 4.1 15.9 5 17 5C18.1 5 19 4.1 19 3C19 1.9 18.1 1 17 1Z'
                          stroke='#BEBEBE'
                          strokeWidth='1.5'
                        />
                        <path
                          d='M10 1C8.9 1 8 1.9 8 3C8 4.1 8.9 5 10 5C11.1 5 12 4.1 12 3C12 1.9 11.1 1 10 1Z'
                          stroke='#BEBEBE'
                          strokeWidth='1.5'
                        />
                      </svg>
                    </span>
                  </div>
                  <p className='text-small text-sm'>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          {/* update button  */}
          <div className='flex justify-end'>
            <Button className={'w-40'}>Update Policy</Button>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* Status  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Status</h6>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>Active</p>
              <Select defaultValue='active'>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                  className={'text-paragraph ! my-3 w-full'}
                >
                  <div className='flex items-center gap-3'>
                    {/* <Checkbox checked={true} iconClass={'text-white'} /> */}
                    <SelectValue placeholder='active' />
                  </div>
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='active'>Active</SelectItem>
                  <SelectItem value='inactive'>Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* tags  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Tags</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>No tags</p>
            </div>
          </div>
        </div>
      </div>
      {/* add vehicle modal  */}
      <Modal
        isOpen={addVehicleModal}
        onClose={() => {
          setAddVehicleModal(false);
          setSelectVehicleModal(true);
        }}
        primaryCloseButton
      >
        <ModalHeader
          title={
            addVehicleStep === 1
              ? 'Select the production year'
              : addVehicleStep === 2
                ? `Select the car’s manufacturer`
                : addVehicleStep === 3
                  ? 'Select the model'
                  : addVehicleStep === 4
                    ? 'Select the car trim'
                    : addVehicleStep === 5
                      ? 'Vehicle  Usage'
                      : addVehicleStep === 6
                        ? 'Plan'
                        : addVehicleStep === 7
                          ? 'Vehicle Value'
                          : addVehicleStep === 8
                            ? 'Enter Registration number'
                            : 'No title'
          }
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          {addVehicleStep === 1 && (
            <div>
              <Label htmlFor='year' className={'text-small mb-2 !text-sm'}>
                Year
              </Label>
              <Input type='search' id='year' placeholder={'2024'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 2 && (
            <div>
              <Label htmlFor='manufacturer' className={'text-small mb-2 !text-sm'}>
                Make
              </Label>
              <Input type='search' id='manufacturer' placeholder={'MBW'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 3 && (
            <div>
              <Label htmlFor='model' className={'text-small mb-2 !text-sm'}>
                Model
              </Label>
              <Input type='search' id='model' placeholder={'X3'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 4 && (
            <div>
              <Label htmlFor='trim' className={'text-small mb-2 !text-sm'}>
                Trim
              </Label>
              <Input type='search' id='trim' placeholder={'XDrive30i'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 5 && (
            <div>
              <Label htmlFor='use' className={'text-small mb-2 !text-sm'}>
                Use
              </Label>
              <Input type='search' id='use' placeholder={'Commercial'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 6 && (
            <div>
              <Label htmlFor='cover' className={'text-small mb-2 !text-sm'}>
                Cover
              </Label>
              <Input type='search' id='cover' placeholder={'Comprehensive'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 7 && (
            <div>
              <Label htmlFor='price' className={'text-small mb-2 !text-sm'}>
                Price
              </Label>
              <Input type='search' id='price' placeholder={'ZMW 500,000 '} className='w-full' />
            </div>
          )}
          {addVehicleStep === 8 && (
            <div>
              <Label htmlFor='regnumber' className={'text-small mb-2 !text-sm'}>
                Reg Number
              </Label>
              <Input
                type='search'
                id='regnumber'
                placeholder={'Enter Reg Number'}
                className='w-full'
              />
            </div>
          )}

          {/* indicator slide  */}
          {addVehicleStep !== 8 && (
            <div className='relative mt-5 h-3 w-full rounded-full bg-neutral-100'>
              <span
                className='bg-primary absolute top-0 left-0 block h-full rounded-full transition-all'
                style={{ width: `${(addVehicleStep / 8) * 100}%` }}
              ></span>
            </div>
          )}
        </ModalBody>
        <ModalFooter className={'justify-center'}>
          {addVehicleStep === 8 ? (
            <Button
              className={'w-32'}
              onClick={() => {
                setAddVehicleModal(false);
                setSelectVehicleModal(true);
                setAddVehicleStep(1);
              }}
            >
              Add Vehicle
            </Button>
          ) : (
            <div className='flex items-center gap-2'>
              <Button
                size='icon'
                variant={'outline'}
                className={'size-5 cursor-pointer rounded-lg'}
                onClick={() => addVehicleStep > 1 && setAddVehicleStep((prev) => prev - 1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                size='icon'
                className={'size-5 cursor-pointer rounded-lg'}
                onClick={() => addVehicleStep < 8 && setAddVehicleStep((prev) => prev + 1)}
              >
                <ChevronRight />
              </Button>
            </div>
          )}
        </ModalFooter>
      </Modal>
      {/* select vehicle modal  */}
      <Modal
        isOpen={selectVehicleModal}
        onClose={() => setSelectVehicleModal(false)}
        primaryCloseButton
      >
        <ModalHeader
          title={'Vehicles'}
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white text-xl font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          <div className='space-y-3'>
            {[{}, {}].map((item, index) => (
              <div
                key={index}
                className='dark:border-input flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#BEBEBE] p-2'
              >
                <div className='flex items-center gap-2'>
                  <Image src={redCar} width={100} height={60} />
                  <span className='text-heading font-bold'>2025 BMW X3 ALJ3405</span>
                </div>
                <Switch defaultChecked />
              </div>
            ))}
            <Button
              variant={'ghost'}
              className={'w-full'}
              onClick={() => {
                setAddVehicleModal(true);
                setSelectVehicleModal(false);
              }}
            >
              <Plus /> Add Vehicle
            </Button>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button className={'w-32'}>Next</Button>
        </ModalFooter>
      </Modal>
      {/* select driver modal  */}
      <Modal
        isOpen={selectDriverModal}
        onClose={() => setSelectDriverModal(false)}
        primaryCloseButton
      >
        <ModalHeader
          title={'Drivers'}
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white text-xl font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          <div className='space-y-3'>
            {[{}, {}].map((item, index) => (
              <div
                key={index}
                className='dark:border-input flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#BEBEBE] p-2'
              >
                <div className='flex items-center gap-2'>
                  <span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='22'
                      height='28'
                      viewBox='0 0 27 33'
                      fill='none'
                    >
                      <path
                        d='M25.8593 19.3464L23.3769 13.2063C22.7324 11.6125 21.2052 10.5826 19.4859 10.5826H18.0151C19.0916 9.45805 19.7538 7.93399 19.7538 6.25808C19.7539 2.80738 16.9465 0 13.4957 0C10.045 0 7.2376 2.80738 7.2376 6.25814C7.2376 7.93405 7.89992 9.45811 8.97635 10.5826H7.50547C5.78624 10.5826 4.25903 11.6125 3.61456 13.2064L1.13208 19.3464C0.51037 20.8842 0.944461 22.6359 2.21232 23.7055L5.62208 26.5818C6.37367 30.2401 9.61824 33 13.4957 33C17.3734 33 20.6184 30.24 21.3698 26.5813L24.7791 23.7054C26.047 22.6359 26.4811 20.8842 25.8593 19.3464ZM9.17119 6.25814C9.17119 3.87357 11.1112 1.93359 13.4957 1.93359C15.8803 1.93359 17.8203 3.87357 17.8203 6.25814C17.8203 8.64265 15.8803 10.5826 13.4957 10.5826C11.1112 10.5826 9.17119 8.64265 9.17119 6.25814ZM7.81794 27.2015L8.70391 27.3467L9.16591 25.9285H10.6455C10.946 26.8117 11.6457 27.5114 12.5289 27.8118V30.9884C10.3778 30.6444 8.59866 29.1737 7.81794 27.2015ZM9.37944 20.4576C10.4657 19.4639 11.9111 18.8569 13.4957 18.8569C15.0803 18.8569 16.5251 19.4643 17.6113 20.4577L16.1771 20.8681L17.1957 23.9949H16.346C15.9423 22.8079 14.8175 21.9513 13.4957 21.9513C12.174 21.9513 11.0492 22.8079 10.6455 23.9949H9.79581L10.8144 20.8681L9.37944 20.4576ZM13.4957 26.0384C12.902 26.0384 12.4189 25.5554 12.4189 24.9617C12.4189 24.3679 12.902 23.8848 13.4957 23.8848C14.0895 23.8848 14.5726 24.3679 14.5726 24.9617C14.5726 25.5554 14.0895 26.0384 13.4957 26.0384ZM14.4625 30.9884V27.8118C15.3458 27.5114 16.0455 26.8117 16.346 25.9285H17.8256L18.2876 27.3467L19.1728 27.2016C18.392 29.1736 16.6135 30.6444 14.4625 30.9884ZM23.5324 22.2274L20.1478 25.0824L19.6121 25.1702L18.6365 22.1755L19.4561 21.9411L20.5405 21.9711L20.594 20.0383L19.8282 20.0171C18.3557 18.1353 16.0648 16.9233 13.4957 16.9233C10.9266 16.9233 8.63623 18.1354 7.16374 20.017L6.39739 20.0383L6.45088 21.9711L7.53524 21.9411L8.35483 22.1755L7.37927 25.1702L6.8436 25.0824L3.45897 22.2274C2.83184 21.6983 2.61702 20.8318 2.92459 20.0711L5.40707 13.9312C5.75466 13.0715 6.57824 12.5162 7.5054 12.5162H19.4859C20.413 12.5162 21.2366 13.0715 21.5842 13.9311L24.0667 20.0712C24.3743 20.8318 24.1595 21.6983 23.5324 22.2274Z'
                        fill='#CA2026'
                      />
                    </svg>
                  </span>
                  <span className='text-heading text-sm font-bold'>PETER TOSH</span>
                </div>
                <Switch defaultChecked />
              </div>
            ))}
            <Button
              variant={'ghost'}
              className={'w-full'}
              onClick={() => {
                setAddDriverModal(true);
                setSelectDriverModal(false);
              }}
            >
              <Plus /> Add Driver
            </Button>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button className={'w-32'}>Next</Button>
        </ModalFooter>
      </Modal>
      {/* add driver modal  */}
      <Modal
        isOpen={addDriverModal}
        onClose={() => {
          setAddDriverModal(false);
          setSelectDriverModal(true);
        }}
        primaryCloseButton
      >
        <ModalHeader
          title={
            addDriverStep === 1
              ? 'What’s their legal name?'
              : addDriverStep === 2
                ? `What’s the status of Betty’s license?`
                : addDriverStep === 3
                  ? 'What is their license number?'
                  : addDriverStep === 4
                    ? 'How are they listed on their license?'
                    : addDriverStep === 5
                      ? 'How are they listed on their license?'
                      : 'No title'
          }
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          {addDriverStep === 1 && (
            <div className='flex items-center gap-4'>
              <div className='w-full'>
                <Label htmlFor='firstName' className={'text-small mb-2 !text-sm'}>
                  First Name
                </Label>
                <Input id='firstName' placeholder={'Betty'} className='w-full' />
              </div>
              <div className='w-full'>
                <Label htmlFor='lastName' className={'text-small mb-2 !text-sm'}>
                  Last Name
                </Label>
                <Input id='lastName' placeholder={'Sombo'} className='w-full' />
              </div>
            </div>
          )}
          {addDriverStep === 2 && (
            <div>
              <Label htmlFor='status' className={'text-small mb-2 !text-sm'}>
                Choose status
              </Label>
              <Select defaultValue='valid'>
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='Choose status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='valid'>Valid</SelectItem>
                  <SelectItem value='suspended'>Suspended</SelectItem>
                  <SelectItem value='expired'>Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          {addDriverStep === 3 && (
            <div>
              <Label htmlFor='experience' className={'text-small mb-2 !text-sm'}>
                Year of Experience
              </Label>
              <Select defaultValue='1'>
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='experience' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1'>1 year</SelectItem>
                  <SelectItem value='2'>2 years</SelectItem>
                  <SelectItem value='3'>3 years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          {addDriverStep === 4 && (
            <div>
              <Label htmlFor='license' className={'text-small mb-2 !text-sm'}>
                License
              </Label>
              <Input id='license' placeholder={'XDrive30i'} className='w-full' />
            </div>
          )}
          {addDriverStep === 5 && (
            <div>
              <Label htmlFor='sex' className={'text-small mb-2 !text-sm'}>
                Choose Sex
              </Label>
              <Select defaultValue='male'>
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='sex' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='male'>Male</SelectItem>
                  <SelectItem value='female'>Female</SelectItem>
                  <SelectItem value='other'>Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* indicator slide  */}
          <div className='relative mt-5 h-3 w-full rounded-full bg-neutral-100'>
            <span
              className='bg-primary absolute top-0 left-0 block h-full rounded-l-full transition-all'
              style={{ width: `${(addDriverStep / 5) * 100}%` }}
            ></span>
          </div>
        </ModalBody>
        <ModalFooter className={'justify-center'}>
          {addDriverStep === 5 ? (
            <Button
              className={'w-32'}
              onClick={() => {
                setAddDriverModal(false);
                setSelectDriverModal(true);
                setAddDriverStep(1);
              }}
            >
              Add Driver
            </Button>
          ) : (
            <div className='flex items-center gap-2'>
              <Button
                size='icon'
                variant={'outline'}
                className={'cursor-pointer rounded-lg'}
                onClick={() => addDriverStep > 1 && setAddDriverStep((prev) => prev - 1)}
              >
                <Plus className='rotate-45' />
              </Button>
              <Button
                size='icon'
                className={'cursor-pointer rounded-lg'}
                onClick={() => addDriverStep < 5 && setAddDriverStep((prev) => prev + 1)}
              >
                <Check />
              </Button>
            </div>
          )}
        </ModalFooter>
      </Modal>
    </div>
  );
}

const documents = [
  {
    id: 1,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M26.036 19C25.1128 19 24.3574 19.7554 24.3574 20.6786V44.1786C24.3574 45.1018 25.1128 45.8571 26.036 45.8571H42.8217C43.7449 45.8571 44.5003 45.1018 44.5003 44.1786V25.7143L37.786 19H26.036Z'
          fill='#E2E5E7'
        />
        <path
          d='M39.4647 25.7143H44.5004L37.7861 19V24.0357C37.7861 24.9589 38.5415 25.7143 39.4647 25.7143Z'
          fill='#B0B7BD'
        />
        <path d='M44.4996 30.7545L39.4639 25.7188H44.4996V30.7545Z' fill='#CAD1D8' />
        <path
          d='M41.1429 40.8259C41.1429 41.2875 40.7652 41.6652 40.3036 41.6652H21.8393C21.3777 41.6652 21 41.2875 21 40.8259V32.433C21 31.9714 21.3777 31.5938 21.8393 31.5938H40.3036C40.7652 31.5938 41.1429 31.9714 41.1429 32.433V40.8259Z'
          fill='#F15642'
        />
        <path
          d='M24.6582 34.9008C24.6582 34.6792 24.8328 34.4375 25.1139 34.4375H26.6641C27.537 34.4375 28.3225 35.0216 28.3225 36.1412C28.3225 37.2021 27.537 37.793 26.6641 37.793H25.5436V38.6792C25.5436 38.9747 25.3556 39.1417 25.1139 39.1417C24.8924 39.1417 24.6582 38.9747 24.6582 38.6792V34.9008ZM25.5436 35.2827V36.9545H26.6641C27.114 36.9545 27.4698 36.5575 27.4698 36.1412C27.4698 35.6721 27.114 35.2827 26.6641 35.2827H25.5436Z'
          fill='white'
        />
        <path
          d='M29.6371 39.1438C29.4155 39.1438 29.1738 39.0229 29.1738 38.7283V34.9163C29.1738 34.6754 29.4155 34.5 29.6371 34.5H31.1738C34.2406 34.5 34.1735 39.1438 31.2343 39.1438H29.6371ZM30.0601 35.3191V38.3255H31.1738C32.9859 38.3255 33.0664 35.3191 31.1738 35.3191H30.0601Z'
          fill='white'
        />
        <path
          d='M35.2607 35.3737V36.4404H36.972C37.2137 36.4404 37.4554 36.6821 37.4554 36.9163C37.4554 37.1379 37.2137 37.3192 36.972 37.3192H35.2607V38.7283C35.2607 38.9633 35.0937 39.1438 34.8587 39.1438C34.5633 39.1438 34.3828 38.9633 34.3828 38.7283V34.9163C34.3828 34.6754 34.5641 34.5 34.8587 34.5H37.2146C37.51 34.5 37.6846 34.6754 37.6846 34.9163C37.6846 35.1311 37.51 35.3729 37.2146 35.3729H35.2607V35.3737Z'
          fill='white'
        />
        <path
          d='M40.3039 41.6596H24.3574V42.4989H40.3039C40.7655 42.4989 41.1431 42.1212 41.1431 41.6596V40.8203C41.1431 41.2819 40.7655 41.6596 40.3039 41.6596Z'
          fill='#CAD1D8'
        />
      </svg>
    ),
    name: 'Policy Schedule',
    description: 'Added by Mark Smith on  25 Sep 2025',
  },
  {
    id: 2,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M26.036 19C25.1128 19 24.3574 19.7554 24.3574 20.6786V44.1786C24.3574 45.1018 25.1128 45.8571 26.036 45.8571H42.8217C43.7449 45.8571 44.5003 45.1018 44.5003 44.1786V25.7143L37.786 19H26.036Z'
          fill='#E2E5E7'
        />
        <path
          d='M39.4647 25.7143H44.5004L37.7861 19V24.0357C37.7861 24.9589 38.5415 25.7143 39.4647 25.7143Z'
          fill='#B0B7BD'
        />
        <path d='M44.4996 30.7545L39.4639 25.7188H44.4996V30.7545Z' fill='#CAD1D8' />
        <path
          d='M41.1429 40.8259C41.1429 41.2875 40.7652 41.6652 40.3036 41.6652H21.8393C21.3777 41.6652 21 41.2875 21 40.8259V32.433C21 31.9714 21.3777 31.5938 21.8393 31.5938H40.3036C40.7652 31.5938 41.1429 31.9714 41.1429 32.433V40.8259Z'
          fill='#F15642'
        />
        <path
          d='M24.6582 34.9008C24.6582 34.6792 24.8328 34.4375 25.1139 34.4375H26.6641C27.537 34.4375 28.3225 35.0216 28.3225 36.1412C28.3225 37.2021 27.537 37.793 26.6641 37.793H25.5436V38.6792C25.5436 38.9747 25.3556 39.1417 25.1139 39.1417C24.8924 39.1417 24.6582 38.9747 24.6582 38.6792V34.9008ZM25.5436 35.2827V36.9545H26.6641C27.114 36.9545 27.4698 36.5575 27.4698 36.1412C27.4698 35.6721 27.114 35.2827 26.6641 35.2827H25.5436Z'
          fill='white'
        />
        <path
          d='M29.6371 39.1438C29.4155 39.1438 29.1738 39.0229 29.1738 38.7283V34.9163C29.1738 34.6754 29.4155 34.5 29.6371 34.5H31.1738C34.2406 34.5 34.1735 39.1438 31.2343 39.1438H29.6371ZM30.0601 35.3191V38.3255H31.1738C32.9859 38.3255 33.0664 35.3191 31.1738 35.3191H30.0601Z'
          fill='white'
        />
        <path
          d='M35.2607 35.3737V36.4404H36.972C37.2137 36.4404 37.4554 36.6821 37.4554 36.9163C37.4554 37.1379 37.2137 37.3192 36.972 37.3192H35.2607V38.7283C35.2607 38.9633 35.0937 39.1438 34.8587 39.1438C34.5633 39.1438 34.3828 38.9633 34.3828 38.7283V34.9163C34.3828 34.6754 34.5641 34.5 34.8587 34.5H37.2146C37.51 34.5 37.6846 34.6754 37.6846 34.9163C37.6846 35.1311 37.51 35.3729 37.2146 35.3729H35.2607V35.3737Z'
          fill='white'
        />
        <path
          d='M40.3039 41.6596H24.3574V42.4989H40.3039C40.7655 42.4989 41.1431 42.1212 41.1431 41.6596V40.8203C41.1431 41.2819 40.7655 41.6596 40.3039 41.6596Z'
          fill='#CAD1D8'
        />
      </svg>
    ),
    name: 'Certificate and Insurance',
    description: 'Added by Mark Smith on  25 Sep 2025',
  },
];
