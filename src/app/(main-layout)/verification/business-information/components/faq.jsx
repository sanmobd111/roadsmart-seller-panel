import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqQuestions = [
  {
    id: 1,
    question: 'Lorem Ipsum is simply dummy text',
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: 2,
    question: 'Lorem Ipsum is simply dummy text',
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: 3,
    question: 'Lorem Ipsum is simply dummy text',
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: 4,
    question: 'Lorem Ipsum is simply dummy text',
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: 5,
    question: 'Lorem Ipsum is simply dummy text',
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
];

const Faq = () => {
  return (
    <div className='lg:pl-8  mt-12 lg:border-l border-border h-fit pb-10'>
      <h2 className='text-heading border-border mb-2 border-b pb-3 text-3xl font-bold'>
        FAQ
      </h2>
      <Accordion type='single' collapsible className='w-full border-b' defaultValue='item-1'>
        {faqQuestions?.map((faq) => (
          <AccordionItem key={faq?.id} value={`item-${faq?.id}`}>
            <AccordionTrigger className='text-paragraph text-base font-semibold'>
              {faq?.question}
            </AccordionTrigger>
            <AccordionContent className='text-paragraph flex flex-col gap-4 text-xs'>
              <p>{faq?.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default Faq;
