'use client';
import { PDFViewer } from '@react-pdf/renderer'; // Direct import
import { useEffect, useState } from 'react';
import SlipPdfDocument from './slip-pdf-documents'; // Direct import

export function PdfViewPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <PDFViewer style={{ width: '100%', height: '100%' }}>
        <SlipPdfDocument />
      </PDFViewer>
    </div>
  );
}
