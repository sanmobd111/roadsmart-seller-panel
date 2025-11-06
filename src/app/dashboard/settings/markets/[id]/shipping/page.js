import { Suspense } from 'react';
import ShippingPage from '../../components/shipping';

export default async function page({ params }) {
  const searchParams = await params;
  const marketName = searchParams?.id;

  return (
    <Suspense fallback={<div>Loading duties and taxes...</div>}>
      <ShippingPage marketName={marketName} />
    </Suspense>
  );
}
