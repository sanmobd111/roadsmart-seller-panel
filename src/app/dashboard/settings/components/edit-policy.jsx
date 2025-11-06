'use client';
import QuillEditor from '@/components/ui/quill-editor';
import { Switch } from '@/components/ui/switch';
import React, { useCallback, useEffect, useState } from 'react';

const EditPolicy = () => {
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
      <div className='border-border mb-4 rounded-lg border p-4 space-y-3'>
        <div className='mb-2 flex items-center justify-between'>
          <div>
            <h4 className='font-medium'>Use automated settings</h4>
            <p className='text-paragraph text-sm'>
              Keep regions and content in sync with latest recommendations
            </p>
          </div>
          <Switch />
        </div>
        {mounted && (
          <QuillEditor
            value='<p>Write your content here...</p>'
            onChange={handleEditorChange}
          />
        )}
        <p>This Privacy Policy is not legal advice, and you are responsible for ensuring its accuracy and complying with applicable laws. By using this policy you agree that you've read and agree to this <span className='text-primary'>disclaimer</span></p>
      </div>
    </div>
  );
};

export default EditPolicy;
