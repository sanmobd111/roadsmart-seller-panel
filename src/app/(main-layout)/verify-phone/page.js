import { Suspense } from 'react';
import { VerifyPhone } from './components/verify-phone-page';

export default function VerifyPhonePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyPhone />
    </Suspense>
  );
}
