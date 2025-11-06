import { Suspense } from 'react';
import { VerifyPhoneOTP } from './components/verify-phone-otp';

export default function VerifyPhoneOTPPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyPhoneOTP />
    </Suspense>
  );
}
