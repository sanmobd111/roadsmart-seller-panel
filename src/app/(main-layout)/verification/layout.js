import Faq from "./business-information/components/faq";

export default function RootLayout({ children }) {
  return (
    <div className='grid grid-cols-1 md:grid-cols-[1fr_380px] gap-10 container py-10 md:py-16'>
      <div>{children}</div>
      <Faq/>
    </div>
  );
}
