'use client';
import { Button } from '@/components/ui/button';
import QuillEditor from '@/components/ui/quill-editor';
import { Switch } from '@/components/ui/switch';
import React, { useCallback, useEffect, useState } from 'react';

const EditRefundPolicy = () => {
  const [formData, setFormData] = useState('');
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  // Handle form input changes
  const handleEditorChange = useCallback((content) => {
    setFormData(content);
  }, []);
  return (
    <div>
      <div className='border-border mb-4 space-y-3 rounded-lg border p-4'>
        <div className='mb-3 flex items-center justify-between gap-10 border p-3 rounded-md'>
          <p className='text-paragraph text-sm'>
            Templates are'nt legal advice, By using policy templates, you agree that you have read
            and agree to the <span className='text-primary'>disclaimer</span>
          </p>
          <Button disabled>Insert template</Button>
        </div>
        {mounted && (
          <QuillEditor value='<p>Write your content here...</p>' onChange={handleEditorChange} />
        )}

      </div>
    </div>
  );
};

export default EditRefundPolicy;
