import { Suspense } from 'react';
import LanguagesDomainsPage from '../../components/languages-domains';

export default async function page({ params }) {
  const searchParams = await params;
  const marketName = searchParams?.id;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LanguagesDomainsPage marketName={marketName} />
    </Suspense>
  );
}
