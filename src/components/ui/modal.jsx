'use client';

import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Modal({
  isOpen,
  onClose,
  children,
  contentClassName,
  overlayClassName,
  primaryCloseButton = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center bg-black/50',
        overlayClassName,
      )}
      onClick={onClose}
    >
      <div
        className={cn(
          'relative w-full max-w-lg overflow-hidden rounded-2xl bg-background shadow-xl',
          contentClassName,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {primaryCloseButton ? (
          <button
            onClick={onClose}
            className='bg-primary/10 text-primary absolute top-4 right-4 z-50 cursor-pointer rounded-md p-1.5'
          >
            <X className='h-5 w-5 ml-[1px]' />
          </button>
        ) : (
          <button
            onClick={onClose}
            className='text-muted-foreground hover:text-foreground absolute top-4 right-4 cursor-pointer'
          >
            <X className='h-5 w-5' />
          </button>
        )}
        <div >{children}</div>
      </div>
    </div>
  );
}
export function ModalHeader({ title, className }) {
  return <div className={cn('p-4 text-lg font-semibold bg-background', className)}>{title}</div>;
}

export function ModalFooter({ className, children }) {
  return <div className={cn('flex justify-end gap-2 p-4', className)}>{children}</div>;
}

export function ModalBody({ className, children }) {
  return <div className={cn('p-4 max-h-[calc(100vh-150px)] overflow-auto', className)}>{children}</div>;
}