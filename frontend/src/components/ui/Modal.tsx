import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={title ?? 'Модальное окно'}
    >
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div
        className={cn(
          'relative w-full max-w-lg mx-4 p-4 bg-white rounded-xl shadow-xl border border-gray-border',
          'animate-in fade-in zoom-in duration-200'
        )}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-border">
            <h3 className="text-lg font-museo font-bold text-primary">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary transition-colors"
              aria-label="Закрыть"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
        {!title && (
          <div className="px-6 py-4 border-t border-gray-border flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-museo font-medium border border-gray-border bg-white text-primary hover:bg-gray-muted focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
            >
              OK
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
