import { Suspense } from 'react';
import MarketDetailsPage from '../components/market-details-page';

export default async function MarketDetailPage({ params }) {
  const searchParams = await params;
  const marketName = searchParams?.id;

  return (
    <Suspense fallback={<div>Loading market details...</div>}>
      <MarketDetailsPage marketName={marketName} />
    </Suspense>
  );
}
