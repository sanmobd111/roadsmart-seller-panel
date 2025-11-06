import logo from '@/assets/logo.png';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { DatePicker, MonthPicker } from '@/components/ui/date-inputs';
import { Modal, ModalBody } from '@/components/ui/modal';
import { Switch } from '@/components/ui/switch';
import { ChevronDown } from 'lucide-react';

import Image from 'next/image';

export function ViewEstimateModal({ viewEstimateModal, setViewEstimateModal }) {
  return (
    <Modal
      isOpen={viewEstimateModal}
      onClose={() => setViewEstimateModal(false)}
      contentClassName={'max-w-full xl:max-w-[1280px] w-full'}
      primaryCloseButton
    >
      <ModalBody className='space-y-4 px-10'>
        <div className='flex items-center justify-center'>
          <Image src={logo} width={200} height={100} alt='logo' className='w-32' />
        </div>
        <div>
          {/* head  */}
          <div className='dark:border-b-input border-b border-b-[#BEBEBE]'>
            <h2 className='text-heading text-lg font-bold'>Estimate</h2>
          </div>
          {/* content  */}
          <div className='mt-4 flex flex-col gap-8 lg:flex-row'>
            {/* left side  */}
            <div className='w-full lg:w-3/5'>
              {/* user info and link  */}
              <div className='my-2 flex flex-wrap items-center justify-between gap-5'>
                <div className='flex items-center gap-2'>
                  <span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='34'
                      height='33'
                      viewBox='0 0 34 33'
                      fill='none'
                    >
                      <circle cx='17' cy='16.5' r='16.5' fill='#CA2026' />
                      <path
                        d='M16.801 17.1177C19.5458 17.1177 21.7895 14.8739 21.7895 12.1292C21.7895 9.38436 19.5458 7.14062 16.801 7.14062C14.0562 7.14062 11.8125 9.38436 11.8125 12.1292C11.8125 14.8739 14.0562 17.1177 16.801 17.1177Z'
                        fill='#FCF2F2'
                      />
                      <path
                        d='M25.3628 21.1062C25.232 20.7794 25.0578 20.4744 24.8617 20.1912C23.8597 18.7099 22.313 17.7296 20.5703 17.49C20.3525 17.4682 20.1129 17.5118 19.9386 17.6425C19.0237 18.3178 17.9345 18.6663 16.8017 18.6663C15.6689 18.6663 14.5797 18.3178 13.6648 17.6425C13.4905 17.5118 13.2509 17.4464 13.0331 17.49C11.2903 17.7296 9.72191 18.7099 8.74164 20.1912C8.54559 20.4744 8.3713 20.8012 8.24063 21.1062C8.17529 21.2369 8.19706 21.3894 8.26239 21.5201C8.43668 21.825 8.6545 22.13 8.85055 22.3914C9.15552 22.8053 9.48229 23.1756 9.85263 23.5242C10.1576 23.8291 10.5061 24.1123 10.8547 24.3955C12.5756 25.6808 14.6451 26.3561 16.7799 26.3561C18.9148 26.3561 20.9842 25.6808 22.7052 24.3955C23.0537 24.1341 23.4022 23.8291 23.7072 23.5242C24.0558 23.1756 24.4043 22.8053 24.7093 22.3914C24.9271 22.1082 25.1232 21.825 25.2975 21.5201C25.4063 21.3894 25.4281 21.2368 25.3628 21.1062Z'
                        fill='#FCF2F2'
                      />
                    </svg>
                  </span>
                  <span className='flex flex-col'>
                    <span className='text-paragraph text-sm font-medium'>Lorem Ipsum</span>
                    <span className='text-small text-xs'>
                      <b>99%</b> Positive feedback
                    </span>
                  </span>
                </div>
                <div className='flex items-center gap-4'>
                  <span className='text-paragraph text-sm font-medium'>Book Appointment</span>
                  <span className='text-paragraph text-sm font-medium'>Send Message</span>
                </div>
              </div>
              {/* estimate items  */}
              <Accordion
                type='single'
                defaultValue='item-1'
                collapsible
                className='w-full overflow-x-auto'
              >
                {[{}, {}].map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>
                      <div className='flex gap-3'>
                        <span>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='80'
                            height='80'
                            viewBox='0 0 109 95'
                            fill='none'
                          >
                            <rect width='109' height='95' rx='8' fill='#FCF2F2' />
                            <path
                              d='M64.7466 66.2752L48.0527 66.1953'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M74.2507 66.3592H79.5225C79.5225 66.3592 79.5225 64.7617 79.5225 60.3686C79.5225 55.9755 65.7041 55.3365 65.7041 55.3365C59.7934 50.7836 52.6845 50.544 46.7737 51.5025C40.3039 52.5409 36.6296 54.4579 35.4315 55.0969C34.2334 55.7359 30.5591 55.8956 30.5591 55.8956L30 63.6435L32.4761 66.1196H38.4667'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M65.7077 55.2559C59.4775 57.8119 53.6466 58.0515 48.2151 55.176L46.7773 51.4219L52.3686 66.1987'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M43.2573 70.9991C45.9042 70.9991 48.0498 68.8534 48.0498 66.2066C48.0498 63.5597 45.9042 61.4141 43.2573 61.4141C40.6105 61.4141 38.4648 63.5597 38.4648 66.2066C38.4648 68.8534 40.6105 70.9991 43.2573 70.9991Z'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M43.2605 68.1969C42.1423 68.1969 41.2637 67.3182 41.2637 66.2C41.2637 65.0817 42.1423 64.2031 43.2605 64.2031C44.3788 64.2031 45.2574 65.0817 45.2574 66.2C45.2574 67.2384 44.3788 68.1969 43.2605 68.1969Z'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M69.618 68.1969C68.4997 68.1969 67.6211 67.3182 67.6211 66.2C67.6211 65.0817 68.4997 64.2031 69.618 64.2031C70.7362 64.2031 71.6148 65.0817 71.6148 66.2C71.6148 67.2384 70.7362 68.1969 69.618 68.1969Z'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M69.4605 70.9991C72.1073 70.9991 74.253 68.8534 74.253 66.2066C74.253 63.5597 72.1073 61.4141 69.4605 61.4141C66.8136 61.4141 64.668 63.5597 64.668 66.2066C64.668 68.8534 66.8136 70.9991 69.4605 70.9991Z'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M74.0117 56.5391L76.408 59.8139L79.5231 60.2932'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M30.6424 57.9844L32.8789 58.5435C33.5977 58.7033 34.1569 59.3422 34.1569 60.141C34.1569 61.1794 33.1185 61.9781 32.16 61.7385L30.5625 61.3391'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M32.959 43.6876C33.3584 32.1856 42.7836 23 54.3655 23C65.9473 23 75.4525 32.1856 75.8518 43.7675'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M46.9375 43.6876C47.0972 32.1856 50.3721 23 54.3659 23C58.3596 23 61.6345 32.1856 61.7942 43.7675'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M32.959 43.6847C33.9175 40.8092 36.6332 39.5312 39.8282 39.5312C43.3427 39.5312 46.2182 41.2885 46.9371 44.5634'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M47.2539 44.4931C47.9728 41.2182 50.8483 39.4609 54.3628 39.4609C57.8773 39.4609 60.7528 41.2182 61.4716 44.4931'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M61.7891 44.4931C62.5079 41.2182 65.3834 39.4609 68.8979 39.4609C72.0929 39.4609 74.8087 40.8188 75.7672 43.6943'
                              stroke='#CA2026'
                              strokeWidth='1.5975'
                              stroke-miterlimit='10'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                          </svg>
                        </span>
                        <div>
                          <div className='flex justify-between gap-5'>
                            <div>
                              <span className='text-small text-xs'>Motor Insurance</span>
                              <p className='text-heading font-medium'>2025 BMW X3 ALJ3405</p>
                            </div>
                            <h4 className='text-heading font-medium'>$580</h4>
                          </div>
                          <div className='flex items-center gap-4'>
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className='flex items-center gap-2'
                            >
                              <b className='text-paragraph text-xs'>Duration</b>
                              <MonthPicker
                                customIcon={<ChevronDown className='text-small h-4 w-4' />}
                                buttonClassName={
                                  'hover:bg-transparent text-xs border-0 w-fit shadow-none'
                                }
                              />
                            </div>
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className='flex items-center gap-2'
                            >
                              <b className='text-paragraph text-xs whitespace-nowrap'>Start Date</b>
                              <DatePicker
                                icon={false}
                                customIcon={<ChevronDown className='text-small h-4 w-4' />}
                                buttonClassName={
                                  'hover:bg-transparent text-xs border-0 w-fit shadow-none'
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className={'space-y-4'}>
                      {/* accordion content as accordion  */}
                      {/* Comprehensive Coverage */}
                      <Accordion
                        type='single'
                        collapsible
                        defaultValue='comprehensive-coverage'
                        className='w-full rounded-lg border px-4'
                      >
                        <AccordionItem value='comprehensive-coverage'>
                          <AccordionTrigger className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                              <span>
                                <svg
                                  xmlns='http://www.w3.org/2000/svg'
                                  width='60'
                                  height='50'
                                  viewBox='0 0 60 50'
                                  fill='none'
                                >
                                  <rect width='60' height='50' rx='8' fill='#FCF2F2' />
                                  <mask id='path-2-inside-1_2_19324' fill='white'>
                                    <path d='M30.8242 25.559V27.971H31.5225V25.559C31.4027 25.5563 31.2858 25.5547 31.1734 25.5547C31.0609 25.5547 30.944 25.5563 30.8242 25.559Z' />
                                  </mask>
                                  <path
                                    d='M30.8242 25.559L30.797 24.3321L29.597 24.3587V25.559H30.8242ZM30.8242 27.971H29.597V29.1983H30.8242V27.971ZM31.5225 27.971V29.1983H32.7497V27.971H31.5225ZM31.5225 25.559H32.7497V24.3587L31.5497 24.3321L31.5225 25.559ZM30.8242 25.559H29.597V27.971H30.8242H32.0515V25.559H30.8242ZM30.8242 27.971V29.1983H31.5225V27.971V26.7438H30.8242V27.971ZM31.5225 27.971H32.7497V25.559H31.5225H30.2952V27.971H31.5225ZM31.5225 25.559L31.5497 24.3321C31.424 24.3293 31.2975 24.3274 31.1734 24.3274V25.5547V26.7819C31.2741 26.7819 31.3815 26.7834 31.4952 26.786L31.5225 25.559ZM31.1734 25.5547V24.3274C31.0492 24.3274 30.9227 24.3293 30.797 24.3321L30.8242 25.559L30.8515 26.786C30.9652 26.7834 31.0726 26.7819 31.1734 26.7819V25.5547Z'
                                    fill='#CA2026'
                                    mask='url(#path-2-inside-1_2_19324)'
                                  />
                                  <path
                                    d='M31.1729 21.2695C31.6679 21.2697 32.2301 21.5994 32.7275 22.3447C33.0947 22.8949 33.3892 23.6241 33.5547 24.46C33.2228 24.4013 32.8857 24.3623 32.5801 24.3359C31.9568 24.2821 31.4057 24.2754 31.1729 24.2754C30.9402 24.2754 30.3883 24.2821 29.7646 24.3359C29.459 24.3623 29.1219 24.4013 28.79 24.46C28.9555 23.6241 29.251 22.8949 29.6182 22.3447C30.1155 21.5995 30.6776 21.2695 31.1729 21.2695Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                  <path
                                    d='M34.7754 22.04C36.0061 22.6241 36.885 23.4836 37.29 24.4404C37.0752 24.4001 36.8458 24.3743 36.6094 24.3652L36.4092 24.3613C36.1058 24.3529 35.8035 24.3815 35.5088 24.4443C35.3744 23.5657 35.1241 22.7502 34.7754 22.04Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                  <path
                                    d='M27.5693 22.04C27.2204 22.7502 26.9694 23.5656 26.835 24.4443C26.6048 24.3953 26.3701 24.367 26.1338 24.3613H25.9355C25.6286 24.3613 25.3289 24.3888 25.0537 24.4404C25.4587 23.4836 26.3382 22.6242 27.5693 22.04Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                  <path
                                    d='M28.083 16.4258C27.9252 16.8233 27.8067 17.2352 27.7305 17.6562C27.6179 17.6409 27.5045 17.631 27.3906 17.6279H27.2295C27.1012 17.6284 26.9744 17.637 26.8506 17.6494C27.1087 17.1907 27.5263 16.767 28.083 16.4258Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                  <mask id='path-8-inside-2_2_19324' fill='white'>
                                    <path d='M31.5225 18.9109C31.4105 18.908 31.2942 18.9065 31.1734 18.9063C31.0526 18.906 30.9362 18.9076 30.8242 18.9109V19.9869H31.5225V18.9109Z' />
                                  </mask>
                                  <path
                                    d='M31.5225 18.9109H32.7497V17.7149L31.5541 17.6841L31.5225 18.9109ZM30.8242 18.9109L30.7878 17.6842L29.597 17.7196V18.9109H30.8242ZM30.8242 19.9869H29.597V21.2142H30.8242V19.9869ZM31.5225 19.9869V21.2142H32.7497V19.9869H31.5225ZM31.5225 18.9109L31.5541 17.6841C31.4316 17.6809 31.3054 17.6793 31.1756 17.679L31.1734 18.9063L31.1711 20.1335C31.2829 20.1337 31.3895 20.1352 31.4909 20.1378L31.5225 18.9109ZM31.1734 18.9063L31.1756 17.679C31.0429 17.6788 30.9136 17.6805 30.7878 17.6842L30.8242 18.9109L30.8607 20.1376C30.9588 20.1347 31.0622 20.1333 31.1711 20.1335L31.1734 18.9063ZM30.8242 18.9109H29.597V19.9869H30.8242H32.0515V18.9109H30.8242ZM30.8242 19.9869V21.2142H31.5225V19.9869V18.7597H30.8242V19.9869ZM31.5225 19.9869H32.7497V18.9109H31.5225H30.2952V19.9869H31.5225Z'
                                    fill='#CA2026'
                                    mask='url(#path-8-inside-2_2_19324)'
                                  />
                                  <path
                                    d='M31.1729 15.6133C31.4039 15.6134 31.7431 15.7843 32.0889 16.333C32.3146 16.6914 32.5056 17.163 32.6377 17.7109C32.1532 17.6443 31.6632 17.6165 31.1729 17.6279C30.6819 17.6165 30.1912 17.6441 29.7061 17.7109C29.8381 17.1628 30.031 16.6915 30.2568 16.333C30.6026 15.7842 30.9418 15.6133 31.1729 15.6133Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                  <path
                                    d='M34.2617 16.4268C34.8181 16.7678 35.2351 17.191 35.4932 17.6494C35.3694 17.637 35.2425 17.6284 35.1143 17.6279H34.9541C34.8402 17.631 34.7268 17.6408 34.6143 17.6562C34.5381 17.2355 34.4194 16.824 34.2617 16.4268Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                  <path
                                    d='M32.4668 32.2539H32.4658C32.1175 32.4601 31.7273 32.5881 31.3242 32.6348C31.6326 32.5452 31.9336 32.4264 32.2207 32.2764L32.2197 32.2754L33.9775 31.3604L32.4668 32.2539ZM25.248 31.7637L26.2822 32.0352L26.1582 32.0186H26.1572C25.7897 31.9609 25.4147 31.9618 25.0479 32.0234L24.9883 31.6953L25.248 31.7637ZM25.6943 27.8174C26.3134 27.8171 26.9204 27.972 27.4541 28.2637V28.2627L29.3389 29.2969C29.6154 29.4487 29.9248 29.5334 30.2402 29.5459C30.5556 29.5584 30.8703 29.4981 31.1582 29.3691V29.3701L34.0264 28.0869C34.2274 27.997 34.4555 27.9744 34.6719 28.0215L34.7637 28.0459C34.9757 28.113 35.1511 28.2434 35.2666 28.4092L35.3115 28.4824L35.3125 28.4844C35.3153 28.4893 35.317 28.4931 35.3174 28.4961L35.3164 28.5068C35.3153 28.5103 35.3125 28.5156 35.3076 28.5215L35.2822 28.541L31.3174 30.6045H31.3164C30.6771 30.9377 29.925 31.0259 29.2168 30.8477H29.2158L25.7461 29.9355L25.168 29.7832L25.001 30.3574L24.8428 30.9014L24.3281 28.0791C24.6878 27.9354 25.0713 27.8489 25.4629 27.8242L25.6943 27.8174ZM39.1104 27.665L39.2393 27.6904C39.3658 27.7272 39.4742 27.7948 39.5557 27.8818L39.6279 27.9756L39.6289 27.9766C39.6326 27.9823 39.6342 27.9877 39.6348 27.9912V28.002C39.633 28.009 39.6258 28.0232 39.6045 28.0361L36.8271 29.6768C36.9088 29.5729 36.9818 29.4621 37.041 29.3428L37.1133 29.1797C37.2114 28.9247 37.2495 28.655 37.2334 28.3877L38.7285 27.7236L38.7275 27.7227C38.8467 27.6698 38.9799 27.6511 39.1104 27.665Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                  <path
                                    d='M23.3291 33.3164L21.8086 33.5762L21.0127 29.2148L21.4199 29.1484L22.1084 29.0352L22.5352 28.9639L23.3291 33.3164Z'
                                    stroke='#CA2026'
                                    strokeWidth='1.22726'
                                  />
                                </svg>
                              </span>
                              <span className='text-heading text-sm font-medium'>
                                Comprehensive Coverage
                              </span>
                              <Switch onClick={(e) => e.stopPropagation()} defaultChecked />
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div>
                              <p className='text-small text-xs'>
                                Covers damages or loss sustained by your own vehicle from
                              </p>
                              <ul class='my-3 flex flex-wrap items-start gap-6 space-y-2'>
                                <li class='flex items-center gap-2'>
                                  <span class='bg-primary max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full'></span>
                                  <p class='text-small text-xs font-semibold'>Accidental damage</p>
                                </li>
                                <li class='flex items-center gap-2'>
                                  <span class='bg-primary max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full'></span>
                                  <p class='text-small text-xs font-semibold'>Fire</p>
                                </li>
                                <li class='flex items-center gap-2'>
                                  <span class='bg-primary max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full'></span>
                                  <p class='text-small text-xs font-semibold'>Theft damage</p>
                                </li>
                              </ul>
                              <div className='flex flex-wrap items-center gap-10'>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    20000$
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Coverage Limit
                                  </span>
                                </div>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    10-20%
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Excess
                                  </span>
                                </div>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Third party libality */}
                      <Accordion
                        type='single'
                        collapsible
                        defaultValue='third-party-liability'
                        className='w-full rounded-lg border px-4'
                      >
                        <AccordionItem value='third-party-liability'>
                          <AccordionTrigger className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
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
                                    d='M27.251 32.6976H23.3007C22.7342 32.6976 22.2734 32.2351 22.2734 31.6664V17.0313C22.2734 16.4626 22.7342 16 23.3007 16H32.2927C32.4475 16 32.5759 16.1289 32.5759 16.2844C32.5759 16.4398 32.4475 16.5687 32.2927 16.5687H23.3007C23.0476 16.5687 22.8399 16.7773 22.8399 17.0313V31.6664C22.8399 31.9204 23.0476 32.1289 23.3007 32.1289H27.251C27.4058 32.1289 27.5342 32.2578 27.5342 32.4133C27.5342 32.5687 27.4058 32.6976 27.251 32.6976Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M34.0338 32.6991H29.8985C29.7436 32.6991 29.6152 32.5702 29.6152 32.4147C29.6152 32.2593 29.7436 32.1303 29.8985 32.1303H34.0338C34.2906 32.1303 34.4983 31.9218 34.4983 31.6678V18.7844C34.4983 18.6289 34.6267 18.5 34.7816 18.5C34.9364 18.5 35.0648 18.6289 35.0648 18.7844V31.6678C35.0648 32.2365 34.6041 32.6991 34.0338 32.6991Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M32.7678 33.9749H22.0234C21.4607 33.9749 21 33.5123 21 32.9474V18.3009C21 17.736 21.4607 17.2734 22.0234 17.2734H22.5559C22.7108 17.2734 22.8392 17.4023 22.8392 17.5578C22.8392 17.7132 22.7108 17.8422 22.5559 17.8422H22.0234C21.7704 17.8422 21.5665 18.0469 21.5665 18.3009V32.9474C21.5665 33.2014 21.7704 33.4062 22.0234 33.4062H32.7678C33.0208 33.4062 33.2247 33.2014 33.2247 32.9474V32.4128C33.2247 32.2573 33.3531 32.1284 33.508 32.1284C33.6628 32.1284 33.7912 32.2573 33.7912 32.4128V32.9474C33.7912 33.5123 33.3305 33.9749 32.7678 33.9749Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M34.7818 19.0746H32.293C32.1382 19.0746 32.0098 18.9456 32.0098 18.7902V16.2916C32.0098 16.1779 32.0777 16.0717 32.1835 16.03C32.2892 15.9845 32.4101 16.011 32.4932 16.0907L34.9819 18.5892C35.0612 18.6689 35.0877 18.794 35.0423 18.9001C34.997 19.0063 34.8951 19.0746 34.7818 19.0746ZM32.5763 18.5058H34.0982L32.5763 16.9779V18.5058Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M37.8148 32.1555C37.7581 32.1555 37.7015 32.1403 37.6524 32.1062C37.1236 31.7384 36.6289 31.7384 36.104 32.1062C36.0171 32.1669 35.9038 32.1745 35.8132 32.1252C35.7188 32.0759 35.6621 31.9773 35.6621 31.8749V19.9356C35.6621 19.2607 36.2097 18.7109 36.8819 18.7109C37.5542 18.7109 38.1018 19.2607 38.1018 19.9356V31.8711C38.1018 31.9773 38.0451 32.0721 37.9507 32.1214C37.9054 32.1441 37.8601 32.1555 37.8148 32.1555ZM36.8782 31.2645C37.0972 31.2645 37.3162 31.3062 37.5315 31.3934V19.9356C37.5315 19.5754 37.2407 19.2797 36.8782 19.2797C36.5156 19.2797 36.2248 19.5716 36.2248 19.9356V31.3934C36.4401 31.31 36.6591 31.2645 36.8782 31.2645Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M36.877 33.9942C36.7713 33.9942 36.6731 33.9336 36.624 33.8388L35.6874 31.9923C35.6156 31.852 35.6723 31.6814 35.812 31.6094C35.9518 31.5374 36.1217 31.5942 36.1935 31.7345L36.877 33.0843L37.5606 31.7345C37.6323 31.5942 37.8023 31.5374 37.942 31.6094C38.0817 31.6814 38.1384 31.852 38.0666 31.9923L37.13 33.8388C37.0809 33.9336 36.9828 33.9942 36.877 33.9942Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M37.8143 21.4062C37.7539 21.4062 37.6934 21.3872 37.6443 21.3493C37.1232 20.9512 36.636 20.9512 36.1148 21.3493C35.9902 21.4441 35.8127 21.4213 35.7183 21.2962C35.6239 21.1711 35.6465 20.9929 35.7712 20.8981C36.4963 20.3484 37.2591 20.3446 37.9842 20.8981C38.1089 20.9929 38.1315 21.1711 38.0371 21.2962C37.9842 21.3645 37.8974 21.4062 37.8143 21.4062Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M38.8435 24.2222C38.6887 24.2222 38.5603 24.0933 38.5603 23.9378V21.9359H37.8125C37.6577 21.9359 37.5293 21.807 37.5293 21.6515C37.5293 21.4961 37.6577 21.3672 37.8125 21.3672H38.8435C38.9984 21.3672 39.1268 21.4961 39.1268 21.6515V23.9378C39.1268 24.097 38.9984 24.2222 38.8435 24.2222Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M26.7576 22.1577H24.3255C23.8761 22.1577 23.5098 21.79 23.5098 21.3388V18.8971C23.5098 18.4459 23.8761 18.0781 24.3255 18.0781H26.7576C27.207 18.0781 27.5733 18.4459 27.5733 18.8971V21.3388C27.5733 21.79 27.207 22.1577 26.7576 22.1577ZM24.3255 18.6468C24.1895 18.6468 24.0763 18.7606 24.0763 18.8971V21.3388C24.0763 21.4753 24.1895 21.589 24.3255 21.589H26.7576C26.8936 21.589 27.0069 21.4753 27.0069 21.3388V18.8971C27.0069 18.7606 26.8936 18.6468 26.7576 18.6468H24.3255Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M25.1263 21.089C25.0546 21.089 24.9828 21.0624 24.9262 21.0055L24.3975 20.4747C24.2842 20.3648 24.2842 20.1828 24.3975 20.0728C24.5108 19.9629 24.6883 19.9629 24.7978 20.0728L25.1263 20.4027L26.2858 19.2387C26.3953 19.1288 26.5766 19.1288 26.6861 19.2387C26.7956 19.3487 26.7956 19.5307 26.6861 19.6406L25.3265 21.0055C25.2699 21.0624 25.1981 21.089 25.1263 21.089Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M26.7576 26.9077H24.3255C23.8761 26.9077 23.5098 26.54 23.5098 26.0888V23.6471C23.5098 23.1959 23.8761 22.8281 24.3255 22.8281H26.7576C27.207 22.8281 27.5733 23.1959 27.5733 23.6471V26.0888C27.5733 26.54 27.207 26.9077 26.7576 26.9077ZM24.3255 23.3968C24.1895 23.3968 24.0763 23.5106 24.0763 23.6471V26.0888C24.0763 26.2253 24.1895 26.339 24.3255 26.339H26.7576C26.8936 26.339 27.0069 26.2253 27.0069 26.0888V23.6471C27.0069 23.5106 26.8936 23.3968 26.7576 23.3968H24.3255Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M25.1255 25.8311C25.0537 25.8311 24.982 25.8046 24.9253 25.7477L24.3966 25.2169C24.2871 25.107 24.2871 24.925 24.3966 24.815C24.5061 24.7051 24.6874 24.7051 24.7969 24.815L25.1255 25.1449L26.2849 23.9809C26.3944 23.8709 26.5757 23.8709 26.6852 23.9809C26.7947 24.0909 26.7947 24.2728 26.6852 24.3828L25.3256 25.7477C25.269 25.8008 25.1972 25.8311 25.1255 25.8311Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M30.45 19.1859H28.252C28.0972 19.1859 27.9688 19.057 27.9688 18.9015C27.9688 18.7461 28.0972 18.6172 28.252 18.6172H30.45C30.6048 18.6172 30.7332 18.7461 30.7332 18.9015C30.7332 19.057 30.6048 19.1859 30.45 19.1859Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M31.4923 20.3968H28.252C28.0972 20.3968 27.9688 20.2679 27.9688 20.1125C27.9688 19.957 28.0972 19.8281 28.252 19.8281H31.4923C31.6471 19.8281 31.7755 19.957 31.7755 20.1125C31.7755 20.2679 31.6509 20.3968 31.4923 20.3968Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M32.5384 21.6156H28.252C28.0972 21.6156 27.9688 21.4867 27.9688 21.3312C27.9688 21.1758 28.0972 21.0469 28.252 21.0469H32.5384C32.6932 21.0469 32.8216 21.1758 32.8216 21.3312C32.8216 21.4867 32.6932 21.6156 32.5384 21.6156Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M30.45 23.9281H28.252C28.0972 23.9281 27.9688 23.7992 27.9688 23.6437C27.9688 23.4883 28.0972 23.3594 28.252 23.3594H30.45C30.6048 23.3594 30.7332 23.4883 30.7332 23.6437C30.7332 23.7992 30.6048 23.9281 30.45 23.9281Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M31.4923 25.1468H28.252C28.0972 25.1468 27.9688 25.0179 27.9688 24.8625C27.9688 24.707 28.0972 24.5781 28.252 24.5781H31.4923C31.6471 24.5781 31.7755 24.707 31.7755 24.8625C31.7755 25.0179 31.6509 25.1468 31.4923 25.1468Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M32.5384 26.3656H28.252C28.0972 26.3656 27.9688 26.2367 27.9688 26.0812C27.9688 25.9258 28.0972 25.7969 28.252 25.7969H32.5384C32.6932 25.7969 32.8216 25.9258 32.8216 26.0812C32.8216 26.2367 32.6932 26.3656 32.5384 26.3656Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M28.5792 33.9715C28.5187 33.9715 28.4621 33.9525 28.413 33.9146C27.8729 33.5203 27.4084 33.0691 27.027 32.5838C26.8835 32.4018 26.7513 32.216 26.6418 32.0378C26.1093 31.1961 25.8336 30.2937 25.8223 29.3572C25.8223 29.2814 25.8525 29.2094 25.9053 29.1525C25.9507 29.107 26.0073 29.0805 26.0677 29.0691C26.9703 28.7582 27.6766 28.4587 28.3752 27.9392C28.3866 27.9316 28.3979 27.9241 28.413 27.9165C28.4243 27.9089 28.4394 27.8975 28.4545 27.8899C28.5489 27.8407 28.666 27.852 28.7529 27.9165C29.3987 28.4018 30.3692 28.7771 31.0679 29.0084C31.185 29.0463 31.2643 29.1563 31.2643 29.2776V29.4179C31.2454 30.5364 30.8527 31.6283 30.1275 32.58C29.7423 33.0843 29.2778 33.5317 28.7491 33.9146C28.6962 33.9525 28.6358 33.9715 28.5792 33.9715ZM26.3963 29.5582C26.4416 30.3165 26.6871 31.0482 27.1214 31.7383C27.2196 31.9013 27.3367 32.0644 27.4688 32.235C27.7785 32.6331 28.1524 33.0008 28.5792 33.3345C28.9946 33.0122 29.3609 32.6444 29.6706 32.2388C30.305 31.4046 30.66 30.4568 30.6903 29.4899C30.0331 29.2662 29.2061 28.9288 28.5754 28.5004C27.9032 28.9705 27.2271 29.2662 26.3963 29.5582Z'
                                    fill='#CA2026'
                                  />
                                  <path
                                    d='M28.1997 31.8097C28.128 31.8097 28.0562 31.7832 28.0034 31.7301L27.4331 31.1766C27.3198 31.0666 27.316 30.8884 27.4255 30.7747C27.5351 30.6609 27.7126 30.6609 27.8259 30.7671L28.1997 31.1311L29.2572 30.1036C29.3705 29.9936 29.548 29.9974 29.6575 30.1112C29.767 30.2249 29.7632 30.4031 29.6499 30.5131L28.3961 31.7339C28.3432 31.7832 28.2715 31.8097 28.1997 31.8097Z'
                                    fill='#CA2026'
                                  />
                                </svg>
                              </span>
                              <span className='text-heading text-sm font-medium'>
                                Third party libality
                              </span>
                              <Switch onClick={(e) => e.stopPropagation()} defaultChecked />
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div>
                              <div className='my-3 flex flex-wrap items-center gap-10'>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    20000$
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Per Person
                                  </span>
                                </div>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    10,0000$
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Per Event
                                  </span>
                                </div>
                              </div>
                              <p className='text-small text-xs'>Combined Single Limit</p>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Act only cover */}
                      <Accordion
                        type='single'
                        collapsible
                        defaultValue='act-only-cover'
                        className='w-full rounded-lg border px-4'
                      >
                        <AccordionItem value='act-only-cover'>
                          <AccordionTrigger className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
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
                                    d='M40.4602 23.5519C39.9299 21.4022 38.7328 19.4755 37.0403 18.0479C35.3479 16.6203 33.2471 15.7649 31.0387 15.6044V14.7857C31.0387 14.5773 30.956 14.3775 30.8086 14.2301C30.6613 14.0828 30.4614 14 30.253 14C30.0446 14 29.8448 14.0828 29.6974 14.2301C29.5501 14.3775 29.4673 14.5773 29.4673 14.7857V15.6044C27.259 15.7649 25.1581 16.6203 23.4657 18.0479C21.7733 19.4755 20.5761 21.4022 20.0458 23.5519C19.9763 23.8332 19.9861 24.1282 20.0741 24.4043C20.1622 24.6803 20.3251 24.9265 20.5447 25.1155C20.759 25.3044 21.0215 25.4301 21.3031 25.4784C21.5846 25.5267 21.874 25.4957 22.1389 25.3889C22.6589 25.1926 23.2112 25.0956 23.7669 25.1029C24.5464 25.0636 25.3178 25.2763 25.9669 25.7095C26.2613 25.9518 26.6307 26.0842 27.0119 26.0842C27.3932 26.0842 27.7626 25.9518 28.0569 25.7095C28.4761 25.4138 28.962 25.2267 29.4712 25.165V33.6429C29.4712 34.268 29.7196 34.8676 30.1616 35.3096C30.6037 35.7517 31.2032 36 31.8284 36C32.4535 36 33.0531 35.7517 33.4951 35.3096C33.9372 34.8676 34.1855 34.268 34.1855 33.6429C34.1855 33.4345 34.1027 33.2346 33.9554 33.0873C33.808 32.9399 33.6082 32.8571 33.3998 32.8571C33.1914 32.8571 32.9916 32.9399 32.8442 33.0873C32.6969 33.2346 32.6141 33.4345 32.6141 33.6429C32.6141 33.8512 32.5313 34.0511 32.384 34.1984C32.2366 34.3458 32.0368 34.4286 31.8284 34.4286C31.62 34.4286 31.4201 34.3458 31.2728 34.1984C31.1254 34.0511 31.0427 33.8512 31.0427 33.6429V25.1658C31.5518 25.2271 32.0378 25.4139 32.4569 25.7095C32.7514 25.9516 33.1208 26.084 33.502 26.084C33.8831 26.084 34.2525 25.9516 34.547 25.7095C35.196 25.2759 35.9674 25.0629 36.747 25.1021C37.3025 25.0947 37.8545 25.1917 38.3742 25.3881C38.6392 25.495 38.9288 25.526 39.2105 25.4777C39.4921 25.4294 39.7548 25.3037 39.9692 25.1147C40.1872 24.9249 40.3485 24.6784 40.4352 24.4026C40.5219 24.1268 40.5305 23.8324 40.4602 23.5519ZM21.5709 23.9314C21.9693 22.3186 22.8105 20.8491 23.9996 19.6889C25.1887 18.5287 26.6783 17.7238 28.3005 17.3652C27.8799 17.9251 27.5097 18.5212 27.1942 19.1464C26.4491 20.6371 26.021 22.2662 25.9371 23.9306C25.246 23.6635 24.511 23.5281 23.7701 23.5315C23.0181 23.5222 22.2714 23.658 21.5709 23.9314ZM30.253 23.5315C29.2898 23.5136 28.3388 23.7491 27.4952 24.2143C27.5425 22.6981 27.9178 21.2101 28.5952 19.8528C29.0339 18.9879 29.592 18.1889 30.253 17.4791C30.9134 18.1891 31.4707 18.9884 31.9085 19.8536C32.5868 21.2104 32.9629 22.6981 33.0109 24.2143C32.1673 23.7489 31.2163 23.5134 30.253 23.5315ZM36.7391 23.5315C35.9981 23.5279 35.263 23.6636 34.5721 23.9314C34.4883 22.2669 34.0602 20.6379 33.3149 19.1472C32.9995 18.5211 32.629 17.9242 32.2079 17.3636C33.8313 17.7242 35.3223 18.5295 36.514 19.6895C37.7056 20.8495 38.5507 22.3183 38.9548 23.9314C38.2481 23.6595 37.4963 23.5238 36.7391 23.5315Z'
                                    fill='#CA2026'
                                  />
                                </svg>
                              </span>
                              <span className='text-heading text-sm font-medium'>
                                Act only cover
                              </span>
                              <Switch onClick={(e) => e.stopPropagation()} defaultChecked />
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div>
                              <div className='my-3 flex flex-wrap items-center gap-10'>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    20000$
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Per Person
                                  </span>
                                </div>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    10,0000$
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Per Event
                                  </span>
                                </div>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    10-20%
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Excess
                                  </span>
                                </div>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Courtesy vehicle */}
                      <Accordion
                        type='single'
                        collapsible
                        defaultValue='courtesy-vehicle'
                        className='w-full rounded-lg border px-4'
                      >
                        <AccordionItem value='courtesy-vehicle'>
                          <AccordionTrigger className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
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
                              <span className='text-heading text-sm font-medium'>
                                Courtesy vehicle
                              </span>
                              <Switch onClick={(e) => e.stopPropagation()} defaultChecked />
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div>
                              <div className='my-3 flex flex-wrap items-center gap-10'>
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
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Wind-shield cover */}
                      <Accordion
                        type='single'
                        collapsible
                        defaultValue='wind-shield-cover'
                        className='w-full rounded-lg border px-4'
                      >
                        <AccordionItem value='wind-shield-cover'>
                          <AccordionTrigger className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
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
                              <span className='text-heading text-sm font-medium'>
                                Wind-shield cover
                              </span>
                              <Switch onClick={(e) => e.stopPropagation()} defaultChecked />
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div>
                              <div className='my-3 flex flex-wrap items-center gap-10'>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    3,000$
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Limit
                                  </span>
                                </div>
                                <div className='flex items-center gap-4'>
                                  <span className='bg-primary/10 text-primary inline-block rounded px-2.5 py-px text-xs font-semibold'>
                                    10-20%
                                  </span>
                                  <span className='text-paragraph text-xs font-semibold'>
                                    Excess
                                  </span>
                                </div>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            {/* right side  */}
            <div className='w-full lg:w-2/5'>
              {/* address billing payment  */}
              <div className='rounded-lg border p-5'>
                <div className='text-small bg-primary/10 flex flex-wrap items-center justify-between gap-2 rounded-lg p-4 text-sm'>
                  <span>Hi Joyce, Here’s your estimate</span>
                  <span className='text-heading text-xl font-black'>ZK 3, 480</span>
                </div>
                {/* shipping address  */}
                <div className='mt-5'>
                  {/* head  */}
                  <h5 className='text-heading dark:border-b-input border-b border-b-[#BEBEBE] pb-2 font-medium'>
                    Shipping Address
                  </h5>
                  {/* content  */}
                  <div className='my-2'>
                    <p className='text-small mb-1 text-xs font-medium'>Joyce Smith</p>
                    <p className='text-small text-xs'>
                      15 Blue Stare Road <br />
                      23 CA New York City <br />
                      NY345678 <br />
                    </p>
                  </div>
                </div>
                {/* Billing address  */}
                <div className='mt-5'>
                  {/* head  */}
                  <h5 className='text-heading dark:border-b-input border-b border-b-[#BEBEBE] pb-2 font-medium'>
                    Billing Address
                  </h5>
                  {/* content  */}
                  <div className='my-2'>
                    <p className='text-small mb-1 text-xs font-medium'>Joyce Smith</p>
                    <p className='text-small text-xs'>
                      15 Blue Stare Road <br />
                      23 CA New York City <br />
                      NY345678 <br />
                    </p>
                  </div>
                </div>
                {/* Payment Info  */}
                <div className='mt-5'>
                  {/* head  */}
                  <h5 className='text-heading dark:border-b-input border-b border-b-[#BEBEBE] pb-2 font-medium'>
                    Payment Info
                  </h5>
                  {/* content  */}
                  <div className='my-2'>
                    <p className='grid grid-cols-2'>
                      <span className='text-small text-xs'>1 Item</span>
                      <span className='text-small mb-1 text-xs font-medium'>ZK 4,280</span>
                    </p>
                    <p className='grid grid-cols-2'>
                      <span className='text-small text-xs'>Item Discount</span>
                      <span className='text-small mb-1 text-xs font-medium'>ZK 600</span>
                    </p>
                    <p className='grid grid-cols-2'>
                      <span className='text-small text-xs'>Shipping</span>
                      <span className='text-small mb-1 text-xs font-medium'>100</span>
                    </p>
                    <p className='grid grid-cols-2'>
                      <span className='text-heading font-bold'>Order Total</span>
                      <span className='text-heading mb-1 font-bold'>100</span>
                    </p>
                  </div>
                </div>
                <Button className={'mt-5 w-full'}>Accept</Button>
              </div>
              {/* right bottom other section 1  */}
              <div className='my-5 rounded-lg border px-5'>
                <Accordion type='single' defaultValue='item-1' collapsible className='w-full'>
                  <AccordionItem value='item-1'>
                    <AccordionTrigger className={'text-heading rounded-none border-b font-bold'}>
                      Lorem Ipsum
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className='mt-5 space-y-2.5'>
                        <p className='grid grid-cols-2'>
                          <span className='text-small text-xs'>Job Title</span>
                          <span className='text-paragraph mb-1 text-xs font-medium'>
                            Lorem Ipsum is simply dummy text
                          </span>
                        </p>
                        <p className='grid grid-cols-2'>
                          <span className='text-small text-xs'>Vehicle Name</span>
                          <span className='text-paragraph mb-1 text-xs font-medium'>
                            2025 BMW X3 ALJ3405
                          </span>
                        </p>
                        <p className='grid grid-cols-2'>
                          <span className='text-small text-xs'>Estimated delivery date</span>
                          <span className='text-paragraph mb-1 text-xs font-medium'>
                            1 Jan 2025
                          </span>
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
              {/* right bottom other section 2  */}
              <div className='my-5 rounded-lg border px-5'>
                <Accordion type='single' defaultValue='item-1' collapsible className='w-full'>
                  <AccordionItem value='item-1'>
                    <AccordionTrigger className={'text-heading rounded-none border-b font-bold'}>
                      Lorem Ipsum
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className='mt-5 space-y-2.5'>
                        <p className='flex flex-col'>
                          <span className='text-heading mb-1 border-b pb-1 text-xs font-semibold'>
                            Scope of Work
                          </span>
                          <span className='text-small grid grid-cols-2 gap-2 text-[10px]'>
                            <span>+ Check noise from engine top</span>
                            <span>+ Perform routine engine service </span>
                          </span>
                        </p>
                        <p className='flex flex-col'>
                          <span className='text-heading mb-1 border-b pb-1 text-xs font-semibold'>
                            Work Carried out
                          </span>
                          <span className='text-small grid grid-cols-2 gap-2 text-[10px]'>
                            <span>+ Replaced cabin filter</span>
                            <span>+ Replaced engine oil</span>
                          </span>
                        </p>
                        <p className='flex flex-col'>
                          <span className='text-heading mb-1 border-b pb-1 text-xs font-semibold'>
                            Recommendations
                          </span>
                          <span className='text-small grid grid-cols-2 gap-2 text-[10px]'>
                            <span>+ Replace the spark plugs</span>
                            <span>+ Replace the air filter </span>
                          </span>
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}
