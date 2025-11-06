import Image from 'next/image';

const EmptySection = ({ img, title, subheading, children }) => {
  return (
    <div className='border border-border mt-4 rounded-3xl'>
      <div className='mr-14 flex flex-col items-center justify-center p-6 lg:p-10 gap-10'>
        <Image src={img} width={361} height={341} className='my-16 max-w-[361px] max-h-[341px] object-contain' alt="empty product image" />
        <div className='flex flex-col items-center justify-center gap-3'>
          <h3 className='text-heading text-2xl font-bold'> {title}</h3>
          <p className='text-paragraph mb-4 text-sm'>{subheading}</p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default EmptySection;
