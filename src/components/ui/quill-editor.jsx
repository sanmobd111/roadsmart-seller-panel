'use client';
import { useEffect, useRef } from 'react';
// Import Quill directly
import 'quill/dist/quill.snow.css';

const QuillEditor = ({ value, onChange, className }) => {
  const editorRef = useRef(null);
  const quillRef = useRef(null);
  const isFirstRender = useRef(true);
  const isUserChange = useRef(false); // Track if changes are from user typing

  // Initialize Quill only once on mount
  useEffect(() => {
    if (!editorRef.current) return;

    // Only create the editor instance once
    if (isFirstRender.current) {
      isFirstRender.current = false;

      // Import Quill dynamically
      import('quill').then((quillModule) => {
        // Get the Quill constructor
        const Quill = quillModule.default;

        // Create Quill instance
        const quillInstance = new Quill(editorRef.current, {
          theme: 'snow',
          modules: {
            toolbar: [
              [{ header: [1, 2, 3, 4, 5, 6, false] }],
              ['bold', 'italic', 'underline', 'strike'],
              [{ list: 'ordered' }, { list: 'bullet' }],
              [{ indent: '-1' }, { indent: '+1' }],
              ['link'],
              ['clean'],
            ],
          },
          placeholder: 'Compose your blog post...',
        }); // Set initial content if provided
        if (value) {
          quillInstance.root.innerHTML = value;
        } // Add change listener
        quillInstance.on('text-change', function (delta, oldDelta, source) {
          if (onChange && source === 'user') {
            // Mark that this change came from the user
            isUserChange.current = true;

            // Use setTimeout to avoid triggering React state updates too frequently
            setTimeout(() => {
              onChange(quillInstance.root.innerHTML);

              // Reset after a short delay
              setTimeout(() => {
                isUserChange.current = false;
              }, 100);
            }, 0);
          }
        });

        // Store the instance
        quillRef.current = quillInstance;
      });
    } // Cleanup function
    return () => {
      // Only clean up on component unmount
      if (quillRef.current) {
        // Remove event listeners to prevent memory leaks
        quillRef.current.off('text-change');
        quillRef.current = null;
      }
    };
  }, []); // Empty dependency array - only run once on mount  // Update content when value prop changes
  useEffect(() => {
    // Only update content when quill is initialized and value is provided
    if (quillRef.current && value !== undefined && !isUserChange.current) {
      // Save current selection (cursor position)
      const selection = quillRef.current.getSelection();

      // Only update HTML if it's different (avoid unnecessary updates)
      if (quillRef.current.root.innerHTML !== value) {
        // This sets content without triggering the text-change event
        quillRef.current.root.innerHTML = value;

        // Restore selection if it existed
        if (selection) {
          setTimeout(() => {
            quillRef.current.setSelection(selection);
          }, 0);
        }
      }
    }
  }, [value]);
  return (
    <div className={className}>
      <div ref={editorRef} className='min-h-[300px] border-0' />
    </div>
  );
};

export default QuillEditor;
