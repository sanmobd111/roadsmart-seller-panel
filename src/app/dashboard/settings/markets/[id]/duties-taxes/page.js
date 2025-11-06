import { Suspense } from 'react';
import DutiesTaxes from '../../components/duties-taxes';

export default async function DutiesTaxesPage({ params }) {
  const searchParams = await params;
  const marketName = searchParams?.id;

  return (
    <Suspense fallback={<div>Loading duties and taxes...</div>}>
      <DutiesTaxes marketName={marketName}/>
    </Suspense>
  );
}
