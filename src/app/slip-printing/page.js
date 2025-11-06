'use client';

import dynamic from 'next/dynamic';
const PdfViewPage = dynamic(() => import('./components/pdf-view').then((mod) => mod.PdfViewPage), {
  ssr: false,
  loading: () => (
    <div
      style={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <p>Loading PDF viewer application...</p>
    </div>
  ),
});

export default function DashboardSlipPrintingPage() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
      }}
    >
      <div
        style={{
          flexGrow: 1,
          minHeight: 0,
        }}
      >
        <PdfViewPage />
      </div>
    </div>
  );
}
