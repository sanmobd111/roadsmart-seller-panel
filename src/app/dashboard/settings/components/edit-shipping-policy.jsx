'use client';
import { Button } from '@/components/ui/button';
import QuillEditor from '@/components/ui/quill-editor';
import React, { useCallback, useEffect, useState } from 'react';

const EditShippingPolicy = () => {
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
    <>
      <div className='p-4'>
        {mounted && (
          <QuillEditor value='<p>Write your content here...</p>' onChange={handleEditorChange} />
        )}
      </div>
    </>
  );
};

export default EditShippingPolicy;
