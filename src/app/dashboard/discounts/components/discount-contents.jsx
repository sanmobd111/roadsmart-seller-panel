import discountsImg from '@/assets/images/discount.png';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export function DiscountsContents() {
  return (
    <div className='mt-7'>
      {/* controls  */}
      <div className='flex flex-wrap items-center justify-between gap-5'>
        <div className='flex items-center justify-center gap-9'>
          <Link href={'/dashboard/discounts/create-discount'}>
            <Button className={'w-[196px]'}>Create Discount</Button>
          </Link>
        </div>
        <div className='flex items-center justify-center gap-9 md:gap-[78px]'>
          <div className='flex items-center justify-center gap-2'>
            <span>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='18'
                height='18'
                viewBox='0 0 21 21'
                fill='none'
              >
                <path
                  d='M19.95 11.55C19.6715 11.55 19.4044 11.6606 19.2075 11.8575C19.0106 12.0545 18.9 12.3215 18.9 12.6V15.75C18.9 16.5854 18.5681 17.3866 17.9774 17.9774C17.3866 18.5681 16.5854 18.9 15.75 18.9H5.25C4.41457 18.9 3.61335 18.5681 3.02261 17.9774C2.43187 17.3866 2.1 16.5854 2.1 15.75V5.25C2.1 4.41457 2.43187 3.61335 3.02261 3.02261C3.61335 2.43187 4.41457 2.1 5.25 2.1H10.5C10.7785 2.1 11.0455 1.98938 11.2425 1.79246C11.4394 1.59555 11.55 1.32848 11.55 1.05C11.55 0.771523 11.4394 0.504451 11.2425 0.307538C11.0455 0.110625 10.7785 0 10.5 0H5.25C3.85812 0.00166725 2.52374 0.555326 1.53953 1.53953C0.555326 2.52374 0.00166725 3.85812 0 5.25V15.75C0.00166725 17.1419 0.555326 18.4763 1.53953 19.4605C2.52374 20.4447 3.85812 20.9983 5.25 21H15.75C17.1419 20.9983 18.4763 20.4447 19.4605 19.4605C20.4447 18.4763 20.9983 17.1419 21 15.75V12.6C21 12.3215 20.8894 12.0545 20.6925 11.8575C20.4955 11.6606 20.2285 11.55 19.95 11.55Z'
                  fill='#CA2026'
                />
                <path
                  d='M5.26076 11.6964C5.29256 11.9178 5.39425 12.1233 5.55102 12.2829C5.70779 12.4425 5.91143 12.5479 6.13226 12.5836C6.18779 12.5928 6.24398 12.5974 6.30026 12.5973C6.49539 12.5974 6.68667 12.5431 6.85267 12.4405C7.01866 12.338 7.15279 12.1912 7.24001 12.0166C8.54306 9.40947 12.0102 9.25302 13.6503 9.35067V11.5473C13.6503 11.7549 13.7119 11.9579 13.8273 12.1305C13.9427 12.3031 14.1066 12.4377 14.2985 12.5171C14.4903 12.5966 14.7014 12.6174 14.905 12.5769C15.1087 12.5364 15.2958 12.4364 15.4426 12.2896L20.6926 7.03962C20.7971 6.93523 20.8783 6.80998 20.9311 6.67205C20.9838 6.53413 21.0069 6.38662 20.9988 6.23918C20.9906 6.09173 20.9515 5.94765 20.8839 5.81636C20.8163 5.68506 20.7218 5.5695 20.6065 5.47722L15.3565 1.27722C15.2021 1.15356 15.0158 1.07606 14.8192 1.05364C14.6227 1.03122 14.4237 1.0648 14.2454 1.1505C14.0671 1.23621 13.9166 1.37056 13.8113 1.53806C13.706 1.70557 13.6502 1.89942 13.6503 2.09727V4.11117C10.7103 3.97362 8.46326 4.67292 6.99221 6.18912C6.33193 6.93331 5.83635 7.80863 5.53796 8.75772C5.23958 9.7068 5.14511 10.7082 5.26076 11.6964Z'
                  fill='#CA2026'
                />
              </svg>
            </span>
            <small className='text-small pr-4'>Export</small>
          </div>
        </div>
      </div>
      {/* contents   */}
      <div className='mr-14 flex flex-col items-center justify-center'>
        <Image src={discountsImg} width={667} height={399} className='my-16' />
        <div className='flex flex-col items-center justify-center gap-1.5'>
          <h3 className='text-heading text-lg font-bold'> Lorem Ipsum is dummy text</h3>
          <p className='text-paragraph mb-4 capitalize'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <Link href={'/dashboard/discounts/create-discount'}>
            <Button className={'w-[196px]'}>Create Discount</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
