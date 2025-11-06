import { Suspense } from 'react';
import ProductsPricingPage from '../../components/products-pricing';

export default async function page({ params }) {
  const searchParams = await params;
  const marketName = searchParams?.id;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsPricingPage marketName={marketName} />
    </Suspense>
  );
}
