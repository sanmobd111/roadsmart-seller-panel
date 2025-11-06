import { Suspense } from 'react';
import { VerifyEmail } from './components/verify-email-page';

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmail />
    </Suspense>
  );
}
